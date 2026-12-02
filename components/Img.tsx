import Image from "next/image";
import type { Photo } from "@/lib/site";

// Thin wrapper over next/image. With NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME set the
// Cloudinary loader in next.config takes over; otherwise files come from /public.
export function Img({ photo, sizes, priority, className, position }: { photo: Photo; sizes: string; priority?: boolean; className?: string; position?: string }) {
  return (
    <Image
      src={photo.src}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      sizes={sizes}
      priority={priority}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
