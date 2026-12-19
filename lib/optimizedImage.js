import variants from "@/lib/imageVariants.json";

// WebP copies made by scripts/optimize-images.mjs. Images without one keep their own file.
const withoutExtension = (src) => src.replace(/\.\w+$/, "");

export function webpOf(src) {
  return variants[src] ? `${withoutExtension(src)}.webp` : src;
}

// Extra <img> attributes for article images: real size (no layout jump) and a phone version.
export function imgVariantProps(src) {
  const variant = variants[src];
  if (!variant) return {};
  const full = webpOf(src);
  const { width, height, phone } = variant;
  if (!phone) return { src: full, width, height };
  return {
    src: full,
    width,
    height,
    srcSet: `${withoutExtension(src)}-${phone}.webp ${phone}w, ${full} ${width}w`,
    sizes: "(max-width: 768px) 100vw, 800px",
  };
}
