import type { Product, Size, StockGroup } from '@/types/queryTypes'

function comboKey(colors: { _id: string }[]): string {
  return colors
    .map((c) => c._id)
    .sort()
    .join('|')
}

export function groupStockByTitle(products: Product[]): StockGroup[] {
  const map = new Map<string, Product[]>()

  for (const p of products) {
    if (!p.title) continue
    const entry = map.get(p.title)
    if (entry) {
      entry.push(p)
    } else {
      map.set(p.title, [p])
    }
  }

  const result: StockGroup[] = []

  for (const [title, items] of map) {
    const first = items[0]
    const colorComboMap = new Map<string, { colors: typeof first.colors extends null ? never : NonNullable<typeof first.colors>; count: number }>()
    const sizeMap = new Map<string, { size: Size; count: number }>()

    for (const p of items) {
      const pColors = p.colors ?? []
      const key = comboKey(pColors)
      const existingCombo = colorComboMap.get(key)
      if (existingCombo) {
        existingCombo.count++
      } else {
        colorComboMap.set(key, { colors: pColors, count: 1 })
      }

      if (p.size) {
        const existing = sizeMap.get(p.size._id)
        if (existing) {
          existing.count++
        } else {
          sizeMap.set(p.size._id, { size: p.size, count: 1 })
        }
      }
    }

    result.push({
      title,
      imageUrl: first.imageUrl,
      imageAlt: first.imageAlt,
      imageHotspot: first.imageHotspot,
      imageCrop: first.imageCrop,
      totalCount: items.length,
      colorCombos: Array.from(colorComboMap.values()),
      sizeCounts: Array.from(sizeMap.values()),
    })
  }

  return result
}
