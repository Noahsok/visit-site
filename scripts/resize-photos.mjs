// Makes small, medium and large copies of every photo so pages load fast,
// and notes each photo's width and height. Runs by itself before "dev" and "build".
import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const WIDTHS = [384, 640, 1200, 2000]; // keep in step with next.config.js
const age = (path) =>
  stat(path).then(
    (s) => s.mtimeMs,
    () => 0,
  );
await mkdir('public/sizes', { recursive: true });
await mkdir('data/generated', { recursive: true });

const sizes = {};
for (const file of (await readdir('public/photos')).filter((f) => f.endsWith('.jpg'))) {
  const name = file.slice(0, -4);
  const source = `public/photos/${file}`;
  const { width, height } = await sharp(source).metadata();
  sizes[name] = { w: width, h: height };
  for (const w of WIDTHS) {
    const copy = `public/sizes/${name}-${w}.jpg`;
    if ((await age(copy)) > (await age(source))) continue;
    await sharp(source)
      .resize({ width: w, withoutEnlargement: true })
      .jpeg({ quality: 82, progressive: true })
      .toFile(copy);
  }
}
await writeFile('data/generated/photo-sizes.json', JSON.stringify(sizes, null, 2));
console.log(`${Object.keys(sizes).length} photos ready.`);
