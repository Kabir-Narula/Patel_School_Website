/**
 * Enhance / upscale pipeline for latest school photography.
 * Uses Lanczos upscale + multi-pass sharpen (no AI binary required).
 */
import sharp from "sharp";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const img = path.join(root, "public", "images");
const raw = path.join(root, "assets", "raw");

async function ensure(dir) {
  await fs.mkdir(dir, { recursive: true });
}

/** Soft upscale: Lanczos → slight denoise → unsharp → webp */
async function upscaleWebp(src, dest, { width, height, fit = "cover", position = "centre", quality = 84, extract } = {}) {
  await ensure(path.dirname(dest));
  let pipe = sharp(src, { failOn: "none" }).rotate();
  if (extract) pipe = pipe.extract(extract);
  // Intermediate enlarge when source is small (true upscale path)
  const meta = await sharp(src, { failOn: "none" }).rotate().metadata();
  const srcW = extract ? extract.width : meta.width;
  const targetW = width || srcW;
  if (srcW && targetW > srcW * 1.15) {
    // Two-step: upscale with lanczos then crop/fit to final box
    pipe = pipe
      .resize(Math.round(srcW * Math.min(2.2, targetW / srcW)), null, {
        kernel: sharp.kernel.lanczos3,
        withoutEnlargement: false,
      })
      .sharpen({ sigma: 0.8, m1: 0.6, m2: 0.4 });
  }
  if (width || height) {
    pipe = pipe.resize(width, height, {
      fit,
      position,
      kernel: sharp.kernel.lanczos3,
      withoutEnlargement: false,
    });
  }
  pipe = pipe
    .modulate({ brightness: 1.04, saturation: 1.06 })
    .sharpen({ sigma: 0.55, m1: 0.5, m2: 0.35 });
  await pipe.webp({ quality, effort: 6 }).toFile(dest);
  const s = await fs.stat(dest);
  console.log(`✓ ${path.relative(root, dest)} (${(s.size / 1024).toFixed(0)} KB)`);
}

async function copyJpg(src, dest) {
  await ensure(path.dirname(dest));
  await fs.copyFile(src, dest);
}

async function main() {
  const hero = path.join(img, "hero");
  const gal = path.join(img, "gallery");
  const lead = path.join(img, "leadership");
  const awards = path.join(img, "awards");
  await ensure(awards);

  // --- HERO: real campus aerial (students.jpg), never promotional banners ---
  const campusSrc = path.join(hero, "students.jpg");
  await upscaleWebp(campusSrc, path.join(hero, "campus.webp"), {
    width: 2400,
    height: 1350,
    position: "centre",
    quality: 86,
  });
  // High-res jpg fallback
  await sharp(campusSrc)
    .resize(1920, 1080, { fit: "cover", kernel: sharp.kernel.lanczos3, withoutEnlargement: false })
    .modulate({ brightness: 1.05, saturation: 1.08 })
    .sharpen({ sigma: 0.65 })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(hero, "campus-hi.jpg"));
  console.log("✓ public/images/hero/campus-hi.jpg");
  // Keep campus.jpg as aerial too (avoid accidental banner use)
  await sharp(campusSrc)
    .resize(1900, 680, { fit: "cover", kernel: sharp.kernel.lanczos3, withoutEnlargement: false })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(hero, "campus.jpg"));
  console.log("✓ public/images/hero/campus.jpg");

  // Crop playground/campus from Feb 2026 admission banner (photo only — skip promo chrome)
  const banner = path.join(raw, "WhatsApp-Image-2026-02-09-at-6.22.29-PM.jpeg");
  const bMeta = await sharp(banner).metadata();
  const cropW = Math.floor(bMeta.width * 0.46);
  const cropH = Math.floor(bMeta.height * 0.58);
  const cropTop = Math.floor(bMeta.height * 0.38);
  await upscaleWebp(banner, path.join(hero, "campus-playground.webp"), {
    width: 1600,
    height: 1000,
    quality: 85,
    extract: { left: 20, top: cropTop, width: cropW, height: cropH },
  });
  await upscaleWebp(banner, path.join(gal, "campus-front.webp"), {
    width: 1200,
    height: 750,
    quality: 84,
    extract: { left: 20, top: cropTop, width: cropW, height: cropH },
  });

  // Upscale existing aerials for welcome / activities
  await upscaleWebp(path.join(hero, "students.jpg"), path.join(hero, "students.webp"), {
    width: 1600,
    height: 1000,
    quality: 84,
  });
  await upscaleWebp(path.join(hero, "activities.jpg"), path.join(hero, "activities.webp"), {
    width: 1600,
    height: 1000,
    quality: 84,
  });

  // --- Group / life photos from collage ---
  const pic = path.join(raw, "pic.jpeg");
  const pMeta = await sharp(pic).metadata();
  // Top group photo region (below title bar)
  await upscaleWebp(pic, path.join(gal, "students-group.webp"), {
    width: 1400,
    height: 780,
    quality: 84,
    extract: {
      left: Math.floor(pMeta.width * 0.06),
      top: Math.floor(pMeta.height * 0.12),
      width: Math.floor(pMeta.width * 0.88),
      height: Math.floor(pMeta.height * 0.38),
    },
  });

  // Human Rights Day collage
  await upscaleWebp(
    path.join(raw, "318629932_587730819824001_5007003054674030025_n.jpg"),
    path.join(gal, "human-rights.webp"),
    { width: 1200, height: 1200, fit: "inside", quality: 82 }
  );

  // --- Awards / proof (news cards) ---
  await upscaleWebp(
    path.join(raw, "WhatsApp-Image-2025-12-09-at-9.30.51-AM.jpeg"),
    path.join(awards, "pride-of-school-2025.webp"),
    { width: 1400, height: 1050, quality: 86 }
  );
  await upscaleWebp(
    path.join(raw, "WhatsApp-Image-2025-12-05-at-11.04.19-AM.jpeg"),
    path.join(awards, "pride-of-india-2025.webp"),
    { width: 1400, height: 1050, quality: 86 }
  );
  await upscaleWebp(path.join(raw, "topper.jpeg"), path.join(awards, "class-x-toppers-2026.webp"), {
    width: 900,
    height: 1350,
    fit: "inside",
    quality: 85,
  });
  await upscaleWebp(path.join(raw, "overall.jpeg"), path.join(awards, "shining-stars-2026.webp"), {
    width: 900,
    height: 1350,
    fit: "inside",
    quality: 85,
  });

  // --- Leadership: remaining office bearers ---
  for (const [src, name] of [
    ["riteshbansal.jpg", "ritesh-bansal"],
    ["vijayarya.jpg", "vijay-arya"],
  ]) {
    await copyJpg(path.join(raw, src), path.join(lead, `${name}.jpg`));
    await upscaleWebp(path.join(raw, src), path.join(lead, `${name}.webp`), {
      width: 480,
      height: 560,
      position: "top",
      quality: 86,
    });
  }

  // Extra management / awards ceremony shots
  await upscaleWebp(path.join(raw, "mgmt2.jpg"), path.join(lead, "management-2.webp"), {
    width: 1600,
    height: 700,
    quality: 84,
  });
  await upscaleWebp(path.join(lead, "management.jpg"), path.join(lead, "management.webp"), {
    width: 1600,
    height: 900,
    quality: 84,
  });

  // Gallery refresh with stronger sources
  await upscaleWebp(path.join(gal, "event-3.jpg"), path.join(gal, "event-1.webp"), {
    width: 1200,
    height: 800,
  });
  await upscaleWebp(path.join(lead, "management.jpg"), path.join(gal, "event-2.webp"), {
    width: 1200,
    height: 800,
  });
  await upscaleWebp(path.join(gal, "event-2.jpg"), path.join(gal, "event-3.webp"), {
    width: 1200,
    height: 800,
  });
  await upscaleWebp(path.join(hero, "activities.jpg"), path.join(gal, "event-4.webp"), {
    width: 1200,
    height: 800,
  });

  // OG image from higher-res campus
  const logo = path.join(img, "logo.png");
  const ogBase = await sharp(campusSrc)
    .resize(1200, 630, { fit: "cover", kernel: sharp.kernel.lanczos3 })
    .modulate({ brightness: 0.42, saturation: 0.9 })
    .toBuffer();
  const logoBuf = await sharp(logo).resize(110, 110, { fit: "contain" }).toBuffer();
  await sharp(ogBase)
    .composite([{ input: logoBuf, top: 48, left: 48 }])
    .webp({ quality: 86 })
    .toFile(path.join(root, "public", "og-image.webp"));
  console.log("✓ public/og-image.webp");

  console.log("\nEnhance pipeline complete.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
