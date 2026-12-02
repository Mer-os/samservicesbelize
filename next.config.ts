import type { NextConfig } from "next";

const isPreviewExport = process.env.PREVIEW_EXPORT === "1";
const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

const nextConfig: NextConfig = {
  // The preview export is a static copy used for sharing drafts.
  // Production on Vercel runs as a normal Next.js app (API routes enabled).
  ...(isPreviewExport ? { output: "export" as const } : {}),
  images: {
    unoptimized: isPreviewExport,
    ...(cloudName && !isPreviewExport
      ? { loader: "custom" as const, loaderFile: "./lib/cloudinary-loader.ts" }
      : {}),
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
