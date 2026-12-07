import QRCode from 'qrcode'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const targetUrl = process.env.QR_TARGET || 'https://swind223.github.io/zhixiaotong-showcase/'

if (targetUrl !== 'https://swind223.github.io/zhixiaotong-showcase/') {
  throw new Error(`Unexpected QR target: ${targetUrl}`)
}

const outDir = path.resolve('deliverables/qr')
await mkdir(outDir, { recursive: true })

const options = {
  errorCorrectionLevel: 'H',
  margin: 6,
  width: 2048,
  color: {
    dark: '#000000',
    light: '#FFFFFF',
  },
}

const pngPath = path.join(outDir, 'zhixiaotong-showcase-qr.png')
const svgPath = path.join(outDir, 'zhixiaotong-showcase-qr.svg')

await QRCode.toFile(pngPath, targetUrl, { ...options, type: 'png' })

const svg = await QRCode.toString(targetUrl, { ...options, type: 'svg' })
await writeFile(svgPath, svg, 'utf8')

console.log(
  JSON.stringify(
    {
      targetUrl,
      pngPath,
      svgPath,
      pngSize: '2048x2048',
      errorCorrectionLevel: options.errorCorrectionLevel,
      quietZoneModules: options.margin,
      colors: options.color,
    },
    null,
    2,
  ),
)
