import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const mark = await readFile(new URL('../public/favicon.svg', import.meta.url))
for (const size of [16, 32, 180, 192, 512]) {
  await sharp(mark).resize(size, size).png().toFile(fileURLToPath(new URL('../public/icon-' + size + '.png', import.meta.url)))
}
const icon = await sharp(mark).resize(32, 32).png().toBuffer()
const header = Buffer.alloc(22)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(1, 4)
header[6] = 32
header[7] = 32
header.writeUInt16LE(1, 10)
header.writeUInt16LE(32, 12)
header.writeUInt32LE(icon.length, 14)
header.writeUInt32LE(22, 18)
await writeFile(new URL('../public/favicon.ico', import.meta.url), Buffer.concat([header, icon]))

const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="2"/></pattern></defs>
  <rect width="1200" height="630" fill="#161245"/><rect width="1200" height="630" fill="url(#grid)"/>
  <g transform="translate(70 66) scale(1.25)"><path d="M32 3 62 27h-6v34H8V27H2Z" fill="#FFC524"/><path d="M14 31c7-2 13-1 17 3v20c-4-4-10-5-17-3Zm36 0c-7-2-13-1-17 3v20c4-4 10-5 17-3Z" fill="#161245"/></g>
  <g font-family="Arial, sans-serif" font-weight="700"><text x="165" y="100" font-size="32" fill="#fff">Kiddies HomeLab</text><text x="165" y="129" font-size="20" fill="#D9D2F5">Online Academy</text>
  <text x="70" y="305" font-size="70" fill="#fff">Every Child <tspan fill="#FFC524">Counts,</tspan></text><text x="70" y="387" font-size="70" fill="#fff">Every Child Matters.</text></g>
  <text x="70" y="492" font-family="Arial, sans-serif" font-size="28" fill="#D9D2F5">Online Mathematics and English tutoring</text>
</svg>`
await sharp(Buffer.from(social)).png().toFile(fileURLToPath(new URL('../public/og-image.png', import.meta.url)))
