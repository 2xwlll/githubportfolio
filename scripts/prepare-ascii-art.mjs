// Generate a static, colored ASCII mosaic from a local illustration.
// Usage: node scripts/prepare-ascii-art.mjs input.png public/images/ascii/name.webp
import sharp from "sharp";

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("Provide an input image and a WebP output path.");

const ramp = " .:-=+*#%@";
const columns = 256;
const cellWidth = 8;
const cellHeight = 14;
const background = [2, 6, 23];
const source = sharp(input);
const { width, height } = await source.metadata();
const rows = Math.round(columns * height / width * cellWidth / cellHeight);
const samples = await source.resize(columns, rows, { fit: "fill" })
  .flatten({ background: "#020617" }).removeAlpha().raw().toBuffer();

// Each character is rasterized once. The browser only needs the finished artwork.
const atlas = await Promise.all([...ramp].map(async character => {
  const mask = new Uint8Array(cellWidth * cellHeight);
  if (character === " ") return mask;
  const { data, info } = await sharp({
    text: { text: character, font: "DejaVu Sans Mono Bold 13", rgba: true },
  }).raw().toBuffer({ resolveWithObject: true });
  const left = Math.floor((cellWidth - info.width) / 2);
  const top = Math.floor((cellHeight - info.height) / 2);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      mask[(top + y) * cellWidth + left + x] = data[(y * info.width + x) * 4 + 3];
    }
  }
  return mask;
}));

const pixelWidth = columns * cellWidth;
const pixelHeight = rows * cellHeight;
const pixels = Buffer.alloc(pixelWidth * pixelHeight * 3);
for (let row = 0; row < rows; row++) {
  for (let column = 0; column < columns; column++) {
    const start = (row * columns + column) * 3;
    const [red, green, blue] = samples.subarray(start, start + 3);
    const light = (red * 0.2126 + green * 0.7152 + blue * 0.0722) / 255;
    const index = Math.round(Math.pow(light, 0.42) * (ramp.length - 1));
    const mask = atlas[index];
    const color = [red, green, blue].map(value => Math.min(255, value * 1.65 + 35));
    const base = [red, green, blue].map((value, channel) => background[channel] + value * 0.35);
    for (let y = 0; y < cellHeight; y++) {
      for (let x = 0; x < cellWidth; x++) {
        const alpha = mask[y * cellWidth + x] / 255;
        const target = ((row * cellHeight + y) * pixelWidth + column * cellWidth + x) * 3;
        for (let channel = 0; channel < 3; channel++) {
          pixels[target + channel] = Math.round(base[channel] * (1 - alpha) + color[channel] * alpha);
        }
      }
    }
  }
}

await sharp(pixels, { raw: { width: pixelWidth, height: pixelHeight, channels: 3 } })
  .webp({ quality: 74, effort: 5, smartSubsample: true }).toFile(output);
