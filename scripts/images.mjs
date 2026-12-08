// Builds responsive WebP files from the client's photos (design/refs) into public/img. Run: node scripts/images.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = path.resolve("../design/refs");
const out = path.resolve("public/img");
fs.mkdirSync(out, { recursive: true });

const jobs = [
  ["01-klas-za-stolom.jpg", "klas", [640, 1024, 1600, 2048]],
  ["02-karmaliuka-kolo-na-kylymi.jpg", "kolo", [384, 560, 768]],
  ["03-vykhovatelka-z-maliukamy.jpg", "ruky-razom", [384, 560, 768]],
  ["04-hrupa-ruky-vhoru.jpg", "ruky-vhoru", [384, 560, 768]],
  ["05-propysy-tsyfry.jpg", "propysy", [384, 560, 768]],
  ["06-anhliiska-stina-helping-hands.jpg", "anhliiska", [480, 720, 960]],
  ["07-karmaliuka-liustra-z-literamy.jpg", "liustra", [384, 560, 768]],
  ["08-karmaliuka-aplikatsiia.jpg", "aplikatsiia", [384, 560, 768]],
  ["09-karmaliuka-maliuvannia.jpg", "maliuvannia", [384, 560, 768]],
  ["10-prohulianka-u-zhyletakh.jpg", "prohulianka", [384, 560, 768]],
  ["11-zymova-prohulianka.jpg", "zyma", [480, 720, 960]],
  ["12-vykhovatelka-akula.jpg", "akula", [480, 720]],
  ["13-karmaliuka-kalendar-vidviduvannia.jpg", "kalendar", [384, 560, 768]],
  ["14-delfiny-dytiachi-roboty.jpg", "delfiny", [480, 720, 960]],
];

for (const [file, name, widths] of jobs) {
  for (const w of widths) {
    await sharp(path.join(src, file))
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .modulate({ brightness: 1.03 })
      .webp({ quality: 74 })
      .toFile(path.join(out, `${name}-${w}.webp`));
  }
}

// Logo: trim empty margins, keep the mark unchanged.
const logo = sharp(path.join(src, "logo-veseli-ta-rozumni.png")).trim();
const buf = await logo.png().toBuffer();
for (const w of [128, 256, 400]) {
  await sharp(buf).resize({ width: w }).webp({ quality: 88, alphaQuality: 90 }).toFile(path.resolve(`public/logo-${w}.webp`));
}
await sharp(path.join(src, "logo-veseli-ta-rozumni-150.png")).resize(64).png().toFile(path.resolve("public/favicon.png"));
await sharp(path.join(src, "logo-veseli-ta-rozumni-150.png")).resize(180).png().toFile(path.resolve("public/apple-touch-icon.png"));
console.log("ok");
