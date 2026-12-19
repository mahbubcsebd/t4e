import Image from "next/image";
import { gradientBackground } from "@/lib/showcase/helpers";
import { webpOf } from "@/lib/optimizedImage";

// App screenshot on the app's own colour, cropped from the top (1280 x 800 source).
export default function AppShot({
  app,
  alt,
  sizes,
  priority = false,
  className = "h-[200px]",
}) {
  return (
    <div
      className={`relative overflow-hidden px-4 pt-4 sm:px-[18px] sm:pt-[18px] ${className}`}
      style={{ background: gradientBackground(app.gradient) }}
    >
      <Image
        src={webpOf(app.image)}
        alt={alt}
        width={1280}
        height={800}
        sizes={sizes}
        priority={priority}
        className="w-full h-full object-cover object-top rounded-t-xl bg-white shadow-[0_8px_24px_rgba(11,27,58,0.18)]"
      />
    </div>
  );
}
