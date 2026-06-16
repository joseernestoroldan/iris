import type { Product } from '@/types/queryTypes'

export function filterProducts(products: Product[], query: string): Product[] {
  if (!query.trim()) return products
  const q = query.toLowerCase().trim()
  return products.filter(
    (p) =>
      p.title?.toLowerCase().includes(q) ||
      p._id.toLowerCase().includes(q)
  )
}
