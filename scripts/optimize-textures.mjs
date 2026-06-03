import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, basename, extname } from 'path';

const SRC = 'public/trophy/textures';
const DEST = 'public/trophy/textures-opt';

await mkdir(DEST, { recursive: true });

const files = await readdir(SRC);
for (const file of files) {
  if (!['.png', '.jpg', '.jpeg'].includes(extname(file).toLowerCase())) continue;
  const src = join(SRC, file);
  const dest = join(DEST, basename(file, extname(file)) + '.webp');
  // Normal maps need higher res to avoid artifacts; others fine at 1024
  const isNormal = file.includes('Normal');
  const size = isNormal ? 1024 : 512;
  await sharp(src)
    .resize(size, size, { fit: 'fill' })
    .webp({ quality: 85 })
    .toFile(dest);
  const srcStat = (await import('fs')).statSync(src);
  const destStat = (await import('fs')).statSync(dest);
  console.log(`${file} → ${basename(dest)} | ${(srcStat.size/1024).toFixed(0)}KB → ${(destStat.size/1024).toFixed(0)}KB`);
}
console.log('Done!');
