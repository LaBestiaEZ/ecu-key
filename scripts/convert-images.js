import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = path.resolve('src/assets');
const outDir = path.resolve('public/assets');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter(f => /herop?c|heromovil|hero/i.test(f));

const widths = [480, 768, 1024, 1920];

async function convert(file) {
  const name = path.parse(file).name;
  const src = path.join(srcDir, file);

  // copy original if not present
  const outOriginal = path.join(outDir, file);
  if (!fs.existsSync(outOriginal)) {
    fs.copyFileSync(src, outOriginal);
  }

  try {
    for (const w of widths) {
      const base = path.join(outDir, `${name}-${w}`);
      await sharp(src).resize({ width: w }).webp({ quality: 80 }).toFile(`${base}.webp`);
      await sharp(src).resize({ width: w }).avif({ quality: 60 }).toFile(`${base}.avif`);
    }
    console.log('Converted', file);
  } catch (err) {
    console.error('Error converting', file, err);
  }
}

Promise.all(files.map(convert)).then(() => console.log('Done'));
