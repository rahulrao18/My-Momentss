// Generates web-optimised copies of everything in /originals:
//   public/images/thumb/<name>.webp  (1000px wide, used by the grid)
//   public/images/full/<name>.webp   (2000px max, used by the lightbox)
//   public/images/hero.webp          (page background, also gets thumb/full copies)
// Usage: npm run images
import sharp from 'sharp'
import { readdir, mkdir } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'originals'
const OUT = 'public/images'
const HERO = 'IMG_20210204_173523-01-01-01.jpeg'

await mkdir(`${OUT}/thumb`, { recursive: true })
await mkdir(`${OUT}/full`, { recursive: true })

for (const file of await readdir(SRC)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue
  const name = path.parse(file).name
  const img = () => sharp(path.join(SRC, file)).rotate() // honour EXIF orientation

  if (file === HERO) {
    await img().resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 70 }).toFile(`${OUT}/hero.webp`)
  }
  await img().resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 75 }).toFile(`${OUT}/thumb/${name}.webp`)
  await img().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${OUT}/full/${name}.webp`)
  console.log('✓', file)
}
