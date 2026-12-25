// Builds responsive WebP derivatives from assets-src/ into public/images/
// and writes lib/images.json (dimensions + available widths) for <Picture>.
// Run: npm run images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "assets-src");
const OUT = path.join(root, "public", "images");
const WIDTHS = [480, 800, 1200, 1600, 2400];

// name → source file (+ optional crop as fractions of the source: left, top, width, height)
// or `sizes`: ready-made files of one picture, smallest first, each encoded at its own width.
const IMAGES = {
  // Official Laadli Group assets
  "radha-krishna": { src: "laadli/radha-krishna.png" },
  "radha-krishna-kadamba": { src: "laadli/radha-krishna-kadamba.jpg" },
  "radha-krishna-mandir": { sizes: ["laadli/Laadli-Website-Images-Home-Page-360-360px-1.jpg", "laadli/Laadli-Website-Images-Home-Page-720-720px-1.jpg", "laadli/Laadli-Website-Images-Home-Page-900-900px-1.jpg"] },
  "radha-calf": { sizes: ["laadli/Laadli-Website-Images-Home-Page-347-573px-01.jpg", "laadli/Laadli-Website-Images-Home-Page-426-704px-01.jpg", "laadli/Laadli-Website-Images-Home-Page-440-728px-01.jpg"] },
  // Testimonials backdrop: one crop per breakpoint
  "radha-peacock-wide": { sizes: ["laadli/Laadli-Website-Images-Home-Page-1600-900px-1.jpg"] },
  "radha-peacock-mid": { sizes: ["laadli/Laadli-Website-Images-Home-Page-1200-800px-1.jpg"] },
  "radha-peacock-small": { sizes: ["laadli/Laadli-Website-Images-Home-Page-800-600px-1.jpg"] },
  "peacock": { src: "laadli/peacock.jpg" },
  "govindvan": { src: "laadli/govindvan-card.jpg", crop: [0, 0, 1, 0.8] },
  "shyamavan": { src: "laadli/shyamavan-card.jpg", crop: [0, 0, 1, 0.8] },
  "radhavan": { src: "laadli/radhavan-card.jpg", crop: [0, 0, 1, 0.8] },
  "heights": { src: "laadli/heights-card.jpg", crop: [0, 0, 1, 0.86] },
  "amenity-golf": { src: "laadli/amenity-golf.jpg" },
  "amenity-gaushala": { src: "laadli/Laadli-Website-Images-Home-Page-440-728px-1.jpg" },
  "amenity-meditation": { src: "laadli/amenity-meditation.jpg" },
  "amenity-gym": { src: "laadli/amenity-gym.jpg" },
  "amenity-resort": { src: "laadli/amenity-resort.jpg" },
  "amenity-pool": { src: "laadli/amenity-pool.jpg" },
  "careers-team": { src: "laadli/careers-team.jpg" },
  "careers-hero": { src: "laadli/careers-hero.jpg", crop: [0, 0, 1, 0.92] },
  "media-hub": { src: "laadli/media-hub.jpg" },
  "blog": { src: "laadli/blog.jpg" },
  "township-aerial": { src: "laadli/township-aerial.jpg" },
  "masterplan": { src: "laadli/masterplan.jpg", crop: [0, 0, 1, 0.94] },
  "signing": { src: "laadli/signing.jpg", crop: [0, 0, 1, 0.92] },
  // Photographs from Wikimedia Commons (credits in lib/credits.ts)
  "vishram-ghat": { src: "commons/vishram-ghat.jpg" },
  "keshi-ghat": { src: "commons/keshi-ghat.jpg" },
  "yamuna-dusk": { src: "commons/yamuna-dusk.jpg" },
  "prem-mandir": { src: "commons/prem-mandir.jpg", crop: [0.3, 0.06, 0.7, 0.86] },
  "banke-bihari-temple": { src: "commons/banke-bihari-temple.jpg", crop: [0, 0, 1, 0.9] },
  "janmasthan-mathura": { src: "commons/janmasthan-mathura.jpg", crop: [0.08, 0.1, 0.84, 0.62] },
  "kusum-sarovar-chhatris": { src: "commons/kusum-sarovar-chhatris.jpg" },
  "kusum-sarovar-pavilion": { src: "commons/kusum-sarovar-pavilion.jpg" },
  "madan-mohan-temple": { src: "commons/madan-mohan-temple.jpg" },
  "radharani-temple-barsana": { src: "commons/radharani-temple-barsana.jpg", crop: [0, 0, 1, 0.8] },
  "garlands": { src: "commons/garland-sellers.jpg", crop: [0.1, 0.42, 0.9, 0.58] },
  "kadamba": { src: "commons/kadamba.jpg" },
  "phool-bangla": { src: "commons/phool-bangla.jpg" },
};

// Project-page images taken from the project pages on laadligroup.com (sv- Shyamavan, gv- Govindvan).
// Careers / contact images from the same site live in assets-src/pages.
for (const dir of ["projects", "pages"]) {
  for (const f of fs.readdirSync(path.join(SRC, dir))) {
    if (/\.(jpe?g|png|webp)$/i.test(f)) IMAGES[f.replace(/\.[^.]+$/, "")] = { src: `${dir}/${f}` };
  }
}

fs.mkdirSync(OUT, { recursive: true });
const manifest = {};

for (const [name, cfg] of Object.entries(IMAGES)) {
  const file = path.join(SRC, cfg.src ?? cfg.sizes.at(-1));
  let base = sharp(file).rotate();
  const meta = await base.metadata();
  let w = meta.width, h = meta.height;
  if (cfg.crop) {
    const [l, t, cw, ch] = cfg.crop;
    const region = { left: Math.round(l * w), top: Math.round(t * h), width: Math.round(cw * w), height: Math.round(ch * h) };
    base = sharp(await base.extract(region).toBuffer());
    w = region.width; h = region.height;
  }
  const buf = await base.toBuffer();
  const sources = new Map(); // width → input
  if (cfg.sizes) {
    for (const s of cfg.sizes) {
      const f = path.join(SRC, s);
      sources.set((await sharp(f).metadata()).width, f);
    }
  } else {
    for (const x of WIDTHS) if (x < w) sources.set(x, buf);
    if (w <= 2400) sources.set(w, buf); // include the native width when it is not oversized
  }
  const widths = [...sources.keys()];
  for (const [x, input] of sources) {
    await sharp(input).resize({ width: x }).webp({ quality: x >= 1600 ? 72 : 76, effort: 5 }).toFile(path.join(OUT, `${name}-${x}.webp`));
  }
  const { dominant } = await sharp(buf).stats();
  const hex = "#" + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, "0")).join("");
  manifest[name] = { w, h, widths, color: hex };
  console.log(name, `${w}x${h}`, widths.join(","));
}

// Logo emblem (cropped from the official lockup) + social share image
const logo = path.join(SRC, "laadli/logo.png");
const emblem = await sharp(logo).extract({ left: 316, top: 0, width: 268, height: 268 }).toBuffer();
await sharp(emblem).resize({ width: 256 }).webp({ quality: 90 }).toFile(path.join(OUT, "emblem.webp"));
await sharp(emblem).resize({ width: 512 }).png().toFile(path.join(root, "app", "icon.png"));
await sharp(emblem).resize({ width: 180, height: 180, fit: "contain", background: "#0e2240" }).flatten({ background: "#0e2240" }).png().toFile(path.join(root, "app", "apple-icon.png"));
await sharp(path.join(root, "public/video/radha-krishna-poster.webp")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82 }).toFile(path.join(root, "public", "og.jpg"));

fs.writeFileSync(path.join(root, "lib", "images.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log("done:", Object.keys(manifest).length, "images");
