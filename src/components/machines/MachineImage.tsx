import type { Locale } from "@/i18n/config";
import { getCatalogCardHero, machineImageAlt } from "@/lib/machine-images";
import { MachinePhotoImg } from "@/components/machines/MachinePhotoImg";
import type { Machine } from "@/types/machine";

interface MachineImageProps {
  machine: Pick<Machine, "name" | "brand" | "slug" | "image" | "images" | "laserType">;
  /** Explicit hero URL : must match catalog card and detail page slide 1. */
  heroSrc?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  /** Override img fit/padding (catalog cards). */
  qualityClassName?: string;
  /** Force img remount / bust browser cache when hero processing changes. */
  imageKey?: string;
  /** Language of the alt text. */
  locale?: Locale;
}

export function MachineImage({
  machine,
  heroSrc,
  priority = false,
  className = "",
  sizes = "(max-width: 768px) 100vw, 400px",
  qualityClassName,
  imageKey,
  locale,
}: MachineImageProps) {
  const src = heroSrc ?? getCatalogCardHero(machine);
  const alt = machineImageAlt(machine, locale);

  if (!src) return null;

  return (
    <div className={`relative overflow-hidden bg-white dark:bg-stone-900 ${className}`}>
      <MachinePhotoImg
        src={src}
        alt={alt}
        imageKey={imageKey ?? `${machine.slug}:${src}`}
        priority={priority}
        sizes={sizes}
        qualityClassName={
          qualityClassName ??
          "object-contain p-4 transition duration-300 group-hover:scale-[1.01]"
        }
      />
    </div>
  );
}
