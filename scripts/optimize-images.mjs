// Converts originals in source-assets/ to responsive WebP in public/images and writes src/data/imageManifest.json
import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'

const SRC = 'source-assets'
const OUT = 'public/images'
const WIDTHS = [400, 800, 1400]
// Stock / theme-demo / duplicate files that are not JB product, client or company imagery
const SKIP = [/^2018_02_(?!(?:7|13|19)\.jpg$)\d+\.jpg$/, /Know-Your-Asian/i, /^2018_01_photo\.jpg$/, /home_banner/, /ground-spices/, /iStock/, /^2018_01_(logo|icon|cropped-icon)/, /cookies-factory/, /^2018_02_(about_us|contact_us|export|feedback(-1)?|Infrastructure|managment|mission|network(-1)?|our_clients)\.jpg$/, /new_banner|second_banner/, /food_industry_hover/]
const manifest = {}
for (const f of fs.readdirSync(SRC).sort()) {
  if (SKIP.some((r) => r.test(f))) continue
  const ext = path.extname(f).toLowerCase()
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue
  const base = path.basename(f, ext).toLowerCase()
  const meta = await sharp(path.join(SRC, f)).metadata()
  const isIcon = meta.width <= 70
  const widths = isIcon ? [meta.width] : WIDTHS.filter((w) => w < meta.width).concat([meta.width > 1400 ? 1400 : meta.width])
  const used = []
  for (const w of [...new Set(widths)]) {
    const outName = `${base}-${w}.webp`
    await sharp(path.join(SRC, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(OUT, outName))
    used.push(w)
  }
  const h = Math.round((meta.height / meta.width) * Math.min(meta.width, 1400))
  manifest[base] = { w: Math.min(meta.width, 1400), h, widths: used, alpha: !!meta.hasAlpha }
}
fs.writeFileSync('src/data/imageManifest.json', JSON.stringify(manifest, null, 1))
console.log(Object.keys(manifest).length, 'images processed')
