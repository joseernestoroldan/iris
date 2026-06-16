"use client"

import { useState, useMemo } from "react"
import type { Product, Color, Category } from "@/types/queryTypes"
import ProductCard from "./ProductCard"
import ProductFilterBar from "./ProductFilterBar/ProductFilterBar"
import styles from "@/app/inventory/[title]/page.module.css"

interface ProductDetailClientProps {
  products: Product[]
  sizes: string[]
  colors: Color[]
  categories: Category[]
}

export default function ProductDetailClient({
  products,
  sizes,
  colors,
  categories,
}: ProductDetailClientProps) {
  const [selectedSizes, setSelectedSizes] = useState<Set<string>>(new Set())
  const [selectedColorIds, setSelectedColorIds] = useState<Set<string>>(new Set())
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<Set<string>>(new Set())

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) => {
      const next = new Set(prev)
      if (next.has(size)) next.delete(size)
      else next.add(size)
      return next
    })
  }

  const toggleColor = (colorId: string) => {
    setSelectedColorIds((prev) => {
      const next = new Set(prev)
      if (next.has(colorId)) next.delete(colorId)
      else next.add(colorId)
      return next
    })
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategoryIds((prev) => {
      const next = new Set(prev)
      if (next.has(categoryId)) next.delete(categoryId)
      else next.add(categoryId)
      return next
    })
  }

  const resetFilters = () => {
    setSelectedSizes(new Set())
    setSelectedColorIds(new Set())
    setSelectedCategoryIds(new Set())
  }

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const bySize =
        selectedSizes.size === 0 ||
        (p.size != null &&
          selectedSizes.has(p.size.abbreviation || p.size.name))

      const byColor =
        selectedColorIds.size === 0 ||
        (p.colors != null && p.colors.some((c) => selectedColorIds.has(c._id)))

      const byCategory =
        selectedCategoryIds.size === 0 ||
        (p.categories != null &&
          p.categories.some((c) => selectedCategoryIds.has(c._id)))

      return bySize && byColor && byCategory
    })
  }, [products, selectedSizes, selectedColorIds, selectedCategoryIds])

  return (
    <section className={styles.detailsSection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Detalles del Producto</h2>
        <ProductFilterBar
          sizes={sizes}
          colors={colors}
          categories={categories}
          selectedSizes={selectedSizes}
          selectedColorIds={selectedColorIds}
          selectedCategoryIds={selectedCategoryIds}
          onSizeToggle={toggleSize}
          onColorToggle={toggleColor}
          onCategoryToggle={toggleCategory}
          onReset={resetFilters}
        />
      </div>

      {filteredProducts.length === 0 ? (
        <div className={styles.emptyFilterState}>
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.emptyFilterIcon}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <p>Ning&uacute;n producto coincide con los filtros seleccionados</p>
          <button className={styles.emptyFilterReset} onClick={resetFilters}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className={styles.productList}>
          {filteredProducts.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      )}
    </section>
  )
}
