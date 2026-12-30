const sharp = require('sharp'), fs = require('fs'), path = require('path')
const pub = path.join(__dirname, '../public'), src = path.join(__dirname, '../src/assets')
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)
;(async () => {
  await sharp(svg(1200, 630, `<rect width="1200" height="630" fill="#100D0D"/><circle cx="980" cy="120" r="280" fill="#401417" opacity=".85"/><rect x="80" y="185" width="72" height="5" fill="#C6A477"/>
  <text x="80" y="300" font-family="Arial" font-size="72" font-weight="700" fill="#F5F1EB">Connecting international</text>
  <text x="80" y="390" font-family="Arial" font-size="72" font-weight="700" fill="#F5F1EB">premium brands with the Middle East.</text>
  <text x="80" y="520" font-family="Arial" font-size="30" fill="#B8B1AD">CoreHub ME · Riyadh · Jeddah · Dubai · Abu Dhabi</text>`)).jpeg({ quality: 88 }).toFile(path.join(pub, 'og-image.jpg'))
  const logo = svg(480, 140, `<rect width="480" height="140" fill="none"/><text x="0" y="100" font-family="Arial" font-size="64" font-weight="700" fill="#100D0D" letter-spacing="6">COREHUB</text>`)
  await sharp(logo).png().toFile(path.join(pub, 'logo.png'))
  await sharp(logo).webp().toFile(path.join(src, 'logo.webp'))
  const markBuf = await sharp(path.join(src, 'Logos/CoreHub Brandmark.png'))
    .trim({ threshold: 0 })
    .resize({ width: 240, height: 240, fit: 'inside' })
    .toBuffer()
  await sharp({
    create: { width: 256, height: 256, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite([{ input: markBuf, gravity: 'center' }])
    .png()
    .toFile(path.join(pub, 'favicon.png'))
  console.log('OG image, logo and favicon generated')
})()
