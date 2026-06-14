import Image from "next/image";
import { galleryImages } from "@/lib/data";

type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  category: string;
  featured?: boolean;
};

type GalleryGridProps = {
  images?: GalleryImage[];
  compact?: boolean;
};

export default function GalleryGrid({
  images = galleryImages,
  compact = false,
}: GalleryGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <div
          key={image.src}
          className={`group relative overflow-hidden rounded-[2rem] bg-white soft-shadow ${
            !compact && index === 0 ? "lg:col-span-2 lg:row-span-2" : ""
          }`}
        >
          <div
            className={
              !compact && index === 0
                ? "relative h-[520px]"
                : "relative h-[320px]"
            }
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                !compact && index === 0
                  ? "(max-width: 1024px) 100vw, 66vw"
                  : "(max-width: 1024px) 50vw, 33vw"
              }
              className="object-cover transition duration-500 group-hover:scale-105"
              priority={index === 0}
            />
          </div>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/75">
              {image.category}
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold text-white">
              {image.title}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}