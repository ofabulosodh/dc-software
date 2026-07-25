import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const assetDirectory = path.resolve("public/cinematic");
const sourceFiles = (await readdir(assetDirectory)).filter((file) =>
  file.endsWith(".png"),
);

await Promise.all(
  sourceFiles.flatMap((file) => {
    const source = path.join(assetDirectory, file);
    const stem = path.basename(file, ".png");

    return [
      sharp(source)
        .webp({ quality: 84, smartSubsample: true })
        .toFile(path.join(assetDirectory, `${stem}.webp`)),
      sharp(source)
        .avif({ quality: 67, effort: 6, chromaSubsampling: "4:4:4" })
        .toFile(path.join(assetDirectory, `${stem}.avif`)),
      sharp(source)
        .resize({ width: 960, withoutEnlargement: true })
        .webp({ quality: 82, smartSubsample: true })
        .toFile(path.join(assetDirectory, `${stem}-mobile.webp`)),
      sharp(source)
        .resize({ width: 960, withoutEnlargement: true })
        .avif({ quality: 65, effort: 6, chromaSubsampling: "4:4:4" })
        .toFile(path.join(assetDirectory, `${stem}-mobile.avif`)),
    ];
  }),
);

console.log(`Optimized ${sourceFiles.length} cinematic source assets.`);
