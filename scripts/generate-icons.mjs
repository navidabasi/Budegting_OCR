// Generates the PWA icon set and standalone logos from public/brand/icon.svg.
// Usage: node scripts/generate-icons.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const pub = (f) => resolve(root, 'public', f)

// Keep the receipt and spending line together as a standalone, transparent logo.
const icon = readFileSync(pub('brand/icon.svg'), 'utf8')
const glyph = icon.match(/<g [\s\S]*<\/g>/)[0]
const standalone = (art) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="12 11 76 76">${art}</svg>\n`
const recolor = (paper, trend) => glyph.replace('#FFFDF4', paper).replace('#84F2BD', trend)
writeFileSync(pub('brand/mark.svg'), standalone(recolor('#00573F', '#1B9567')))
writeFileSync(pub('brand/mark-dark.svg'), standalone(glyph))
writeFileSync(pub('mask-icon.svg'), standalone(recolor('#000000', '#000000')))

// Platform masks supply their own corners. Scale the artwork around its centre
// so the furthest point stays inside the maskable icon's 40% safe radius.
function platformIcon(scale) {
    const inset = 50 * (1 - scale)
    return icon.replace('rx="22"', 'rx="0"').replace(glyph,
        `<g transform="translate(${inset} ${inset}) scale(${scale})">${glyph}</g>`)
}

const png = (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer()
for (const size of [192, 512]) {
    writeFileSync(pub(`pwa-${size}x${size}.png`), await png(icon, size))
    writeFileSync(pub(`pwa-maskable-${size}x${size}.png`), await png(platformIcon(0.9), size))
}
writeFileSync(pub('apple-touch-icon.png'), await png(platformIcon(1), 180))

// favicon.ico: ICO container holding PNG images (valid for all modern browsers).
// Snap the smallest tab icon to the pixel grid so the receipt lines stay distinct.
const tiny = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16">
    <rect width="16" height="16" rx="3.5" fill="#00573F"/>
    <path fill="#FFFDF4" fill-rule="evenodd" d="M3 4Q3 2 5 2H11Q13 2 13 4V7L9 10L7 8L3 11ZM5 4V5H9V4ZM10 4V5H11V4ZM5 6V7H8V6Z"/>
    <path fill="#84F2BD" d="M3 13L7 10L9 12L13 9V12Q13 14 11 14H5Q3 14 3 13Z"/>
</svg>`
const sizes = [16, 32, 48]
const pngs = await Promise.all(sizes.map((size) => png(size === 16 ? tiny : icon, size)))
const header = Buffer.alloc(6)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = 6 + 16 * sizes.length
const entries = pngs.map((buf, i) => {
    const e = Buffer.alloc(16)
    e.writeUInt8(sizes[i], 0)
    e.writeUInt8(sizes[i], 1)
    e.writeUInt16LE(1, 4)
    e.writeUInt16LE(32, 6)
    e.writeUInt32LE(buf.length, 8)
    e.writeUInt32LE(offset, 12)
    offset += buf.length
    return e
})
writeFileSync(pub('favicon.ico'), Buffer.concat([header, ...entries, ...pngs]))

console.log('Icons and logos written to public/')
