"use client"

import { useState } from "react"
import type { Product } from "@/types/queryTypes"
import PortableText from "@/components/PortableText/PortableText"
import SellModal from "./SellModal/SellModal"
import styles from "./ProductCard.module.css"

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <article
        className={styles.card}
        style={{ animationDelay: `${index * 60}ms` }}
      >
      <div className={styles.imageWrapper}>
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.imageAlt || product.title}
            className={styles.image}
            style={{
              objectPosition: product.imageHotspot
                ? `${product.imageHotspot.x * 100}% ${product.imageHotspot.y * 100}%`
                : "center",
              ...(product.imageCrop && {
                clipPath:
                  `inset(${product.imageCrop.top * 100}% ${product.imageCrop.right * 100}% ` +
                  `${product.imageCrop.bottom * 100}% ${product.imageCrop.left * 100}%)`,
              }),
            }}
          />
        ) : (
          <div className={styles.placeholder}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21,15 16,10 5,21" />
            </svg>
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
        </div>

        <div className={styles.metaGrid}>
          {product.size && (
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Talla</span>
              <span className={styles.metaValue}>
                {product.size.abbreviation || product.size.name}
              </span>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Colores</span>
              <div className={styles.colorList}>
                {product.colors.map((c) =>
                  c.color?.hex ? (
                    <span
                      key={c._id}
                      className={styles.colorDot}
                      style={{ backgroundColor: c.color.hex }}
                      title={c.name}
                    />
                  ) : null,
                )}
              </div>
            </div>
          )}

          {product.categories && product.categories.length > 0 && (
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Categor&iacute;as</span>
              <div className={styles.categoryList}>
                {product.categories.map((cat) => (
                  <span key={cat._id} className={styles.categoryBadge}>
                    {cat.category}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {product.description && product.description.length > 0 && (
          <div className={styles.description}>
            <span className={styles.metaLabel}>Descripci&oacute;n</span>
            <PortableText value={product.description} />
          </div>
        )}

        <button
          className={styles.sellButton}
          onClick={() => setIsModalOpen(true)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="16,12 12,8 8,12" />
            <line x1="12" y1="16" x2="12" y2="8" />
          </svg>
          Vender
        </button>
      </div>
    </article>

    <SellModal
      product={product}
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
    />
    </>
  )
}

export default ProductCard
