import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const srcDir = path.resolve('src/assets');
const outDir = path.resolve('public/assets');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter(f => /herop?c|heromovil|hero/i.test(f));

async function convert(file) {
  const name = path.parse(file).name;
  const src = path.join(srcDir, file);
  const outWebp = path.join(outDir, `${name}.webp`);
  const outAvif = path.join(outDir, `${name}.avif`);

  try {
    await sharp(src).resize({ width: 1920 }).toFile(outWebp);
    await sharp(src).resize({ width: 1920 }).toFormat('avif').toFile(outAvif);
    console.log('Converted', file);
  } catch (err) {
    console.error('Error converting', file, err);
  }
}

Promise.all(files.map(convert)).then(() => console.log('Done'));
