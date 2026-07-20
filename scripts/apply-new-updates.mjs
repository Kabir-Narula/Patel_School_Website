/**
 * One-off pipeline: process the "new updates" drop into site-ready images.
 * Sources live in assets/raw/new-updates (copied from the supplied folder).
 * Outputs webp + jpg into public/images — same conventions as enhance-images.mjs.
 */
import sharp from "sharp";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const src = path.join(root, "assets", "raw", "new-updates");
const lead = path.join(root, "public", "images", "leadership");
const gal = path.join(root, "public", "images", "gallery");

async function ensure(dir) {
  await fs.mkdir(dir, { recursive: true });
}

function polish(pipe) {
  return pipe.modulate({ brightness: 1.03, saturation: 1.06 }).sharpen({ sigma: 0.6 });
}

/** Portrait → webp + jpg at target box (cover crop from the top keeps faces). */
async function portrait(srcFile, destBase, { width, height, quality = 82 }) {
  await ensure(path.dirname(destBase));
  const input = path.join(src, srcFile);
  const resized = () =>
    polish(sharp(input).rotate()).resize(width, height, { fit: "cover", position: "top" });
  await resized().webp({ quality, effort: 5 }).toFile(`${destBase}.webp`);
  await resized().jpeg({ quality: 85, mozjpeg: true }).toFile(`${destBase}.jpg`);
  for (const ext of ["webp", "jpg"]) {
    const s = await fs.stat(`${destBase}.${ext}`);
    console.log(`✓ ${path.relative(root, destBase)}.${ext} (${(s.size / 1024).toFixed(0)} KB)`);
  }
}

async function main() {
  // Leadership grid — 640×640 squares (rendered aspect-square on /about)
  await portrait("devki-nandan-src.jpg", path.join(lead, "devki-nandan"), { width: 640, height: 640 });
  await portrait("amanjot-singh-src.jpg", path.join(lead, "amanjot-singh"), { width: 640, height: 640 });
  await portrait("ritesh-bansal-src.jpg", path.join(lead, "ritesh-bansal"), { width: 640, height: 640 });
  await portrait("vijay-arya-src.jpg", path.join(lead, "vijay-arya"), { width: 640, height: 640 });

  // Principal — 4:5 portrait for the About page card
  await portrait("principal-src.jpg", path.join(lead, "principal"), { width: 600, height: 750 });

  // Campus panorama — keep native 960×340, polish only (no upscale)
  await ensure(gal);
  const pano = path.join(src, "campus-panorama-src.jpg");
  await polish(sharp(pano).rotate()).webp({ quality: 82, effort: 5 }).toFile(path.join(gal, "campus-panorama.webp"));
  await polish(sharp(pano).rotate()).jpeg({ quality: 85, mozjpeg: true }).toFile(path.join(gal, "campus-panorama.jpg"));
  console.log("✓ public/images/gallery/campus-panorama.(webp|jpg)");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
