/**
 * Final image pipeline — only real photography, never promotional banners.
 */
import sharp from "sharp";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const img = path.join(root, "public", "images");

async function ensure(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function webp(src, dest, opts = {}) {
  await ensure(path.dirname(dest));
  const { width, height, fit = "cover", position = "centre", quality = 82 } = opts;
  let pipe = sharp(src);
  if (width || height) pipe = pipe.resize(width, height, { fit, position });
  // Mild polish: slightly brighter + more contrast for web
  pipe = pipe.modulate({ brightness: 1.03, saturation: 1.08 }).sharpen({ sigma: 0.6 });
  await pipe.webp({ quality, effort: 5 }).toFile(dest);
  const s = await fs.stat(dest);
  console.log(`✓ ${path.relative(root, dest)} (${(s.size / 1024).toFixed(0)} KB)`);
}

async function main() {
  const hero = path.join(img, "hero");
  const fac = path.join(img, "facilities");
  const gal = path.join(img, "gallery");
  const lead = path.join(img, "leadership");

  // REAL campus aerials as hero (NOT the admission banner)
  await webp(path.join(hero, "students.jpg"), path.join(hero, "campus.webp"), {
    width: 1920, height: 1080, position: "centre",
  });
  await webp(path.join(hero, "students.jpg"), path.join(hero, "students.webp"), {
    width: 1400, height: 900,
  });
  await webp(path.join(hero, "activities.jpg"), path.join(hero, "activities.webp"), {
    width: 1400, height: 900,
  });

  // Facility cards — crop from real photos only
  const crops = [
    { out: "labs.webp", src: path.join(hero, "students.jpg"), pos: "left" },
    { out: "smart-class.webp", src: path.join(hero, "activities.jpg"), pos: "centre" },
    { out: "library.webp", src: path.join(lead, "management.jpg"), pos: "centre" },
    { out: "computer.webp", src: path.join(gal, "event-3.jpg"), pos: "centre" },
    { out: "sports.webp", src: path.join(hero, "activities.jpg"), pos: "bottom" },
    { out: "clubs.webp", src: path.join(gal, "event-2.jpg"), pos: "centre" },
    { out: "transport.webp", src: path.join(hero, "students.jpg"), pos: "right" },
    { out: "art.webp", src: path.join(gal, "event-4.jpg"), pos: "centre" },
  ];
  for (const c of crops) {
    await webp(c.src, path.join(fac, c.out), { width: 900, height: 620, position: c.pos, quality: 80 });
  }

  // Gallery
  await webp(path.join(gal, "event-3.jpg"), path.join(gal, "event-1.webp"), { width: 900, height: 675 });
  await webp(path.join(lead, "management.jpg"), path.join(gal, "event-2.webp"), { width: 900, height: 675 });
  await webp(path.join(gal, "event-2.jpg"), path.join(gal, "event-3.webp"), { width: 900, height: 675, position: "centre" });
  await webp(path.join(hero, "activities.jpg"), path.join(gal, "event-4.webp"), { width: 900, height: 675 });

  // Leadership
  for (const n of ["devki-nandan", "harpreet-singh", "amanjot-singh"]) {
    await webp(path.join(lead, `${n}.jpg`), path.join(lead, `${n}.webp`), { width: 480, height: 560, position: "top" });
  }
  await webp(path.join(lead, "management.jpg"), path.join(lead, "management.webp"), { width: 1200, height: 800 });

  // Logo + OG
  const logo = path.join(img, "logo.png");
  await webp(logo, path.join(img, "logo.webp"), { width: 256, height: 256, fit: "contain", quality: 90 });

  const ogBase = await sharp(path.join(hero, "students.jpg"))
    .resize(1200, 630, { fit: "cover" })
    .modulate({ brightness: 0.45, saturation: 0.9 })
    .toBuffer();
  const logoBuf = await sharp(logo).resize(100, 100, { fit: "contain" }).toBuffer();
  await sharp(ogBase)
    .composite([{ input: logoBuf, top: 48, left: 48 }])
    .webp({ quality: 85 })
    .toFile(path.join(root, "public", "og-image.webp"));
  console.log("✓ public/og-image.webp");

  console.log("\nImage pipeline complete.");
}

main().catch((e) => { console.error(e); process.exit(1); });
