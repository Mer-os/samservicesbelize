// Used automatically when NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is set.
// Images live in Cloudinary under the folder "sams-services/" using the same
// file names as /public/images (e.g. public/images/generator.webp ->
// sams-services/generator). Upload them once, then set the env var on Vercel.
type LoaderArgs = { src: string; width: number; quality?: number };

export default function cloudinaryLoader({ src, width, quality }: LoaderArgs) {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloud || src.startsWith("http")) return src;
  const id = src.replace(/^\/images\//, "").replace(/\.[a-z]+$/i, "");
  const params = ["f_auto", "c_limit", `w_${width}`, `q_${quality || "auto"}`];
  return `https://res.cloudinary.com/${cloud}/image/upload/${params.join(",")}/sams-services/${id}`;
}
