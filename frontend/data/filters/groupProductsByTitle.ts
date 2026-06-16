import type { Product, ProductGroup } from '@/types/queryTypes'

export function groupProductsByTitle(products: Product[]): ProductGroup[] {
  const map = new Map<string, ProductGroup>()

  for (const p of products) {
    if (!p.title) continue
    let group = map.get(p.title)
    if (!group) {
      group = {
        title: p.title,
        price: p.price,
        imageUrl: p.imageUrl,
        imageAlt: p.imageAlt,
        imageHotspot: p.imageHotspot,
        imageCrop: p.imageCrop,
        sizes: [],
        colors: [],
        categories: [],
      }
      map.set(p.title, group)
    }
    if (p.size && !group.sizes.some((s) => s._id === p.size!._id)) {
      group.sizes.push(p.size)
    }
    for (const c of p.colors ?? []) {
      if (!group.colors.some((x) => x._id === c._id)) {
        group.colors.push(c)
      }
    }
    for (const c of p.categories ?? []) {
      if (!group.categories.some((x) => x._id === c._id)) {
        group.categories.push(c)
      }
    }
  }

  return Array.from(map.values())
}
