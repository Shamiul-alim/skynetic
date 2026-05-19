import fs from "fs";
import path from "path";
import sharp from "sharp";

const inputDir = path.join(process.cwd(), "public", "images", "loader");
const outputDir = path.join(process.cwd(), "public", "images", "loader-optimized");

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const files = fs
    .readdirSync(inputDir)
    .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort();

for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const fileName = path.parse(file).name;
    const outputPath = path.join(outputDir, `${fileName}.webp`);

    await sharp(inputPath)
        .resize({
            width: 520,
            withoutEnlargement: true
        })
        .webp({
            quality: 72,
            effort: 4
        })
        .toFile(outputPath);

    console.log(`Optimized: ${file} -> ${fileName}.webp`);
}

console.log("Loader images optimized successfully.");