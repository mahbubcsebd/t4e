// npm run images
// Makes WebP copies (full size up to 1600px wide, plus 800px for phones) of every
// PNG/JPG over 200 KB in public/images and records them in lib/imageVariants.json.
// The originals stay: social cards (og:image) need JPG/PNG.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, "public/images");
const MANIFEST = path.join(ROOT, "lib/imageVariants.json");
const MIN_BYTES = 200 * 1024;
const FULL_WIDTH = 1600;
const PHONE_WIDTH = 800;
const QUALITY = 82;

const isLargeImage = (file) => /\.(png|jpe?g)$/i.test(file) && fs.statSync(file).size > MIN_BYTES;

async function writeWebp(file, target, width) {
  const info = await sharp(file)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: QUALITY, smartSubsample: true })
    .toFile(target);
  return info;
}

async function buildVariant(file) {
  const base = file.replace(/\.\w+$/, "");
  const full = await writeWebp(file, `${base}.webp`, FULL_WIDTH);
  const entry = { width: full.width, height: full.height };
  if (full.width <= PHONE_WIDTH) return entry;
  await writeWebp(file, `${base}-${PHONE_WIDTH}.webp`, PHONE_WIDTH);
  return { ...entry, phone: PHONE_WIDTH };
}

// Skip files no page uses, so unused originals get no copies.
function usedIn(files) {
  const roots = ["app", "components", "lib", "content", "dictionaries"];
  const text = roots
    .flatMap((dir) => fs.readdirSync(path.join(ROOT, dir), { recursive: true }).map((f) => path.join(ROOT, dir, f)))
    .filter((f) => /\.(jsx?|json|md)$/.test(f) && f !== MANIFEST)
    .map((f) => fs.readFileSync(f, "utf8"))
    .join("\n");
  return files.filter((file) => text.includes(publicPath(file)));
}

const publicPath = (file) => `/${path.relative(path.join(ROOT, "public"), file).replaceAll("\\", "/")}`;

async function main() {
  const large = fs.readdirSync(IMAGES_DIR, { recursive: true })
    .map((f) => path.join(IMAGES_DIR, f))
    .filter(isLargeImage);
  const files = usedIn(large).filter((f) => !f.endsWith("t4e-logo.png")); // structured data only
  const entries = [];
  for (const file of files) entries.push([publicPath(file), await buildVariant(file)]);
  entries.sort(([a], [b]) => a.localeCompare(b));
  fs.writeFileSync(MANIFEST, `${JSON.stringify(Object.fromEntries(entries), null, 2)}\n`);
  const size = (f) => fs.statSync(f).size;
  const before = files.reduce((sum, f) => sum + size(f), 0);
  const after = files.reduce((sum, f) => sum + size(f.replace(/\.\w+$/, ".webp")), 0);
  console.log(`${files.length} images: ${Math.round(before / 1024)} KB -> ${Math.round(after / 1024)} KB`);
}

main().catch((error) => {
  console.error("optimize-images failed:", error);
  process.exit(1);
});
