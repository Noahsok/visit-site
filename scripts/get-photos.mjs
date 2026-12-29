// Downloads full-quality originals from Squarespace into public/photos.
// Run once with "npm run photos" BEFORE cancelling Squarespace.
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
const photos = JSON.parse(await readFile('data/photos.json', 'utf8'));
let failed = 0;
for (const [name, p] of Object.entries(photos)) {
  if (!p.source) continue;
  try {
    const res = await fetch(`${p.source}?format=2500w`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    let img = sharp(
      await sharp(Buffer.from(await res.arrayBuffer()))
        .rotate()
        .toBuffer(),
    );
    if (p.crop) {
      const { width: w, height: h } = await img.metadata();
      const [l, t, r, b] = p.crop;
      img = img.extract({
        left: Math.round(w * l) + 2,
        top: Math.round(h * t) + 2,
        width: Math.round(w * (r - l)) - 4,
        height: Math.round(h * (b - t)) - 4,
      });
    }
    await img.jpeg({ quality: 90 }).toFile(`public/photos/${name}.jpg`);
    console.log('saved', name);
  } catch (e) {
    failed++;
    console.error('FAILED', name, e.message);
  }
}
console.log(failed ? `${failed} failed. Run it again before cancelling Squarespace.` : 'All photos saved.');
process.exit(failed ? 1 : 0);
