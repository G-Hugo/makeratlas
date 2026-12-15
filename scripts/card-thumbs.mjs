#!/usr/bin/env node
/**
 * Card photos at one size and framing: next to each main photo, <name>.card.webp (800 × 600).
 * The machine is cut out of its white margin, then centred at the same scale on a white
 * 4:3 ground, so every catalog card shows its machine at a comparable size.
 * Writes src/lib/card-thumbs.json (slug → URL with a content hash); a machine without
 * an entry keeps its main photo on cards.
 *
 * Run after adding or changing a machine photo: node scripts/card-thumbs.mjs
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const machinesDir = path.join(root, "content", "machines");
const publicDir = path.join(root, "public");
const manifestPath = path.join(root, "src", "lib", "card-thumbs.json");

const W = 800;
const H = 600;
const MAX_W = Math.round(W * 0.84);
const MAX_H = Math.round(H * 0.78);
/** A pixel darker than this (0-255 luminance) belongs to the machine, not the white margin. */
const INK = 244;

/** Areas painted white before cropping (source pixels): award badges printed on the photo. */
const BLANK = {
  "xtool-m1-ultra": [{ left: 1150, top: 0, width: 450, height: 330 }],
};

async function makeThumb(slug, srcFile, outFile) {
  let img = sharp(srcFile).flatten({ background: "#ffffff" });
  const blanks = BLANK[slug] ?? [];
  if (blanks.length) {
    const overlays = blanks.map((b) => ({
      input: {
        create: { width: b.width, height: b.height, channels: 3, background: "#ffffff" },
      },
      left: b.left,
      top: b.top,
    }));
    img = sharp(await img.composite(overlays).png().toBuffer());
  }

  const { data, info } = await img.clone().greyscale().raw().toBuffer({ resolveWithObject: true });
  let minX = info.width;
  let minY = info.height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < info.height; y++) {
    const row = y * info.width;
    for (let x = 0; x < info.width; x++) {
      if (data[row + x] < INK) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return false;

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const scale = Math.min(MAX_W / cropW, MAX_H / cropH);
  const w = Math.max(1, Math.round(cropW * scale));
  const h = Math.max(1, Math.round(cropH * scale));
  const machine = await img
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .resize(w, h, { kernel: "lanczos3" })
    .png()
    .toBuffer();

  await sharp({ create: { width: W, height: H, channels: 3, background: "#ffffff" } })
    .composite([{ input: machine, left: Math.round((W - w) / 2), top: Math.min(H - h, Math.round((H - h) / 2) + 10) }])
    .webp({ quality: 82 })
    .toFile(outFile);
  return true;
}

const manifest = {};
const done = new Set();
let made = 0;
for (const file of fs.readdirSync(machinesDir).filter((f) => f.endsWith(".json")).sort()) {
  const m = JSON.parse(fs.readFileSync(path.join(machinesDir, file), "utf8"));
  if (m.status !== "published") continue;
  const src = m.image || m.images?.[0]?.src;
  if (!src || !src.startsWith("/machines/")) continue;
  const srcFile = path.join(publicDir, src.split("?")[0]);
  if (!fs.existsSync(srcFile)) {
    console.warn(`  photo missing for ${m.slug}: ${src}`);
    continue;
  }
  // Named after the source photo: power tiers sharing one photo share one card photo.
  const base = path.basename(srcFile).replace(/\.[a-z0-9]+$/i, "");
  const outName = BLANK[m.slug] ? `${base}.${m.slug}.card.webp` : `${base}.card.webp`;
  const outFile = path.join(path.dirname(srcFile), outName);
  if (!done.has(outFile)) {
    if (!(await makeThumb(m.slug, srcFile, outFile))) continue;
    done.add(outFile);
    made++;
  }
  const hash = crypto.createHash("sha1").update(fs.readFileSync(outFile)).digest("hex").slice(0, 8);
  manifest[m.slug] = `${path.posix.dirname(src.split("?")[0])}/${outName}?v=${hash}`;
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(`${made} card photos written, manifest: ${path.relative(root, manifestPath)}`);
