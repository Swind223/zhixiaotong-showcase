import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
import jsQR from 'jsqr'
import { PNG } from 'pngjs'

const targetUrl = 'https://swind223.github.io/zhixiaotong-showcase/'
const pngPath = 'deliverables/qr/zhixiaotong-showcase-qr.png'
const svgPath = 'deliverables/qr/zhixiaotong-showcase-qr.svg'

function decode(buffer, label) {
  const png = PNG.sync.read(buffer)
  const rgba = new Uint8ClampedArray(png.data.buffer, png.data.byteOffset, png.data.byteLength)
  const result = jsQR(rgba, png.width, png.height, { inversionAttempts: 'dontInvert' })
  if (!result) throw new Error(`${label}: jsQR could not decode`)
  return {
    label,
    width: png.width,
    height: png.height,
    decoded: result.data,
    matchesTarget: result.data === targetUrl,
  }
}

function analyzePng(buffer) {
  const png = PNG.sync.read(buffer)
  const colors = new Set()
  let minX = png.width
  let minY = png.height
  let maxX = -1
  let maxY = -1
  let darkPixels = 0

  for (let y = 0; y < png.height; y += 1) {
    for (let x = 0; x < png.width; x += 1) {
      const index = (png.width * y + x) << 2
      const r = png.data[index]
      const g = png.data[index + 1]
      const b = png.data[index + 2]
      const a = png.data[index + 3]
      colors.add(`${r},${g},${b},${a}`)
      if (r < 128 && g < 128 && b < 128) {
        darkPixels += 1
        minX = Math.min(minX, x)
        minY = Math.min(minY, y)
        maxX = Math.max(maxX, x)
        maxY = Math.max(maxY, y)
      }
    }
  }

  return {
    width: png.width,
    height: png.height,
    colors: [...colors],
    darkPixels,
    darkBoundingBox: { minX, minY, maxX, maxY },
    whiteMarginsPx: {
      left: minX,
      top: minY,
      right: png.width - 1 - maxX,
      bottom: png.height - 1 - maxY,
    },
    whiteMarginPercent: {
      left: ((minX / png.width) * 100).toFixed(2),
      top: ((minY / png.height) * 100).toFixed(2),
      right: (((png.width - 1 - maxX) / png.width) * 100).toFixed(2),
      bottom: (((png.height - 1 - maxY) / png.height) * 100).toFixed(2),
    },
  }
}

const pngBuffer = readFileSync(pngPath)
const svgText = readFileSync(svgPath, 'utf8')
const pngAnalysis = analyzePng(pngBuffer)
const pngDecode = decode(pngBuffer, 'PNG')

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1100, height: 1100 } })
const svgDataUrl = `data:image/svg+xml;base64,${Buffer.from(svgText).toString('base64')}`
await page.setContent(
  `<style>html,body{margin:0;background:#fff;display:grid;place-items:center;width:1100px;height:1100px}img{width:1000px;height:1000px;display:block}</style><img id="qr" src="${svgDataUrl}" alt="QR">`,
)
await page.waitForSelector('#qr')
await page.waitForTimeout(300)
const svgRaster = await page.locator('#qr').screenshot()
const svgDecode = decode(svgRaster, 'SVG (rendered at 1000px)')
const barcodeDetectorAvailable = await page.evaluate(() => 'BarcodeDetector' in window)
await browser.close()

const report = {
  targetUrl,
  files: {
    png: pngPath,
    svg: svgPath,
  },
  pngAnalysis,
  pngDecode,
  svgDecode,
  svgWellFormed: /^<svg[\s\S]*<\/svg>\s*$/.test(svgText.trim()),
  barcodeDetectorAvailable,
  allDecodesMatch: pngDecode.matchesTarget && svgDecode.matchesTarget,
}

console.log(JSON.stringify(report, null, 2))
if (!report.allDecodesMatch) process.exit(1)
