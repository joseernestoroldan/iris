import { getProductsByTitle } from "@/client"
import { testProducts } from "@/utils/testProducts"
import type { Product } from "@/types/queryTypes"
import Link from "next/link"
import ProductDetailClient from "@/components/Inventory/ProductDetail/ProductDetailClient"
import styles from "./page.module.css"

export const dynamic = "force-dynamic"

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ title: string }>
}) {
  const { title } = await params
  const decodedTitle = decodeURIComponent(title)

  const { data: sanityProducts } = await getProductsByTitle(decodedTitle)
  const products: Product[] =
    sanityProducts && sanityProducts.length > 0
      ? sanityProducts
      : testProducts.filter(
          (p) => p.title.toLowerCase() === decodedTitle.toLowerCase(),
        )

  if (products.length === 0) {
    return (
      <div className={styles.container}>
        <Link href="/inventory" className={styles.backLink}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15,18 9,12 15,6" />
          </svg>
          Volver al Inventario
        </Link>
        <div className={styles.emptyState}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={styles.emptyIcon}>
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p>Producto no encontrado</p>
          <span>No se encontraron productos con el t&iacute;tulo &ldquo;{decodedTitle}&rdquo;</span>
        </div>
      </div>
    )
  }

  const allSizes: string[] = Array.from(
    new Set(
      products
        .map((p) => p.size?.abbreviation || p.size?.name)
        .filter((s): s is string => !!s),
    ),
  )
  const allColors = Array.from(
    new Map(
      products
        .flatMap((p) => p.colors || [])
        .map((c) => [c._id, c]),
    ).values(),
  )
  const allCategories = Array.from(
    new Map(
      products
        .flatMap((p) => p.categories || [])
        .map((c) => [c._id, c]),
    ).values(),
  )

  return (
    <div className={styles.container}>
      <Link href="/inventory" className={styles.backLink}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15,18 9,12 15,6" />
        </svg>
        Volver al Inventario
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.productTitle}>{decodedTitle}</h1>
          <div className={styles.heroMeta}>
            <span className={styles.variantCount}>
              {products.length} {products.length === 1 ? "variante" : "variantes"}
            </span>
            <span className={styles.heroDivider} />
            <span className={styles.priceRange}>
              ${Math.min(...products.map((p) => p.price)).toFixed(2)}
              {new Set(products.map((p) => p.price)).size > 1 &&
                ` – $${Math.max(...products.map((p) => p.price)).toFixed(2)}`}
            </span>
          </div>

          <div className={styles.heroTags}>
            {allSizes.length > 0 && (
              <div className={styles.heroTagGroup}>
                <span className={styles.heroTagLabel}>Tallas</span>
                <div className={styles.heroTagList}>
                  {allSizes.map((s) => (
                    <span key={s} className={styles.heroSizeTag}>{s}</span>
                  ))}
                </div>
              </div>
            )}

            {allColors.length > 0 && (
              <div className={styles.heroTagGroup}>
                <span className={styles.heroTagLabel}>Colores</span>
                <div className={styles.heroTagList}>
                  {allColors.map((c) =>
                    c.color?.hex ? (
                      <span
                        key={c._id}
                        className={styles.heroColorDot}
                        style={{ backgroundColor: c.color.hex }}
                        title={c.name}
                      />
                    ) : null,
                  )}
                </div>
              </div>
            )}

            {allCategories.length > 0 && (
              <div className={styles.heroTagGroup}>
                <span className={styles.heroTagLabel}>Categor&iacute;as</span>
                <div className={styles.heroTagList}>
                  {allCategories.map((cat) => (
                    <span key={cat._id} className={styles.heroCategoryTag}>
                      {cat.category}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      <ProductDetailClient
        products={products}
        sizes={allSizes}
        colors={allColors}
        categories={allCategories}
      />
    </div>
  )
}
