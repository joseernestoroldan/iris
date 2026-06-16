import {NextRequest, NextResponse} from 'next/server'
import {writeClient} from '@/lib/sanityWriteClient'

export async function POST(request: NextRequest) {
  try {
    const {name, hex} = await request.json()
    if (!name || !hex) {
      return NextResponse.json({error: 'Name and hex color are required'}, {status: 400})
    }
    const doc = await writeClient.create({
      _type: 'colors',
      name,
      color: {_type: 'color', hex, alpha: 1, rgb: hexToRgb(hex), hsl: hexToHsl(hex)},
    })
    return NextResponse.json(doc, {status: 201})
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to create color'
    return NextResponse.json({error: message}, {status: 500})
  }
}

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return {r, g, b, a: 1}
}

function hexToHsl(hex: string) {
  let r = parseInt(hex.slice(1, 3), 16) / 255
  let g = parseInt(hex.slice(3, 5), 16) / 255
  let b = parseInt(hex.slice(5, 7), 16) / 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }

  return {h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100), a: 1}
}
