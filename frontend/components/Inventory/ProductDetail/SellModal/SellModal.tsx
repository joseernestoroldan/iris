"use client"

import { useState, useCallback, useEffect } from "react"
import { createPortal } from "react-dom"
import { useRouter } from "next/navigation"
import type { Product } from "@/types/queryTypes"
import styles from "./SellModal.module.css"

interface SellModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
}

export default function SellModal({ product, isOpen, onClose }: SellModalProps) {
  const router = useRouter()
  const [phase, setPhase] = useState<"confirm" | "success">("confirm")
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (isOpen) setPhase("confirm")
  }, [isOpen])

  const handleSell = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/products/sell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: product._id }),
      })
      if (!res.ok) throw new Error("Failed to sell product")
      setPhase("success")
    } catch (err) {
      console.error("Error selling product:", err)
    } finally {
      setLoading(false)
    }
  }, [product._id])

  const handleRevert = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/products/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      })
      if (!res.ok) throw new Error("Failed to restore product")
      onClose()
    } catch (err) {
      console.error("Error restoring product:", err)
    } finally {
      setLoading(false)
    }
  }, [product, onClose])

  const handleConfirm = useCallback(() => {
    router.refresh()
    onClose()
  }, [router, onClose])

  if (!isOpen || !mounted) return null

  const modal = (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {phase === "confirm" ? (
          <div className={styles.phase}>
            <div className={styles.header}>
              <h2 className={styles.title}>Confirmar Venta</h2>
              <p className={styles.subtitle}>
                &iquest;Est&aacute;s segura de que deseas vender este producto?
              </p>
            </div>

            <div className={styles.productCard}>
              {product.imageUrl && (
                <div className={styles.thumbWrapper}>
                  <img
                    src={product.imageUrl}
                    alt={product.imageAlt || ""}
                    className={styles.thumb}
                  />
                </div>
              )}
              <div className={styles.productInfo}>
                <span className={styles.productTitle}>{product.title}</span>
                <code className={styles.productId}>{product._id}</code>
                <span className={styles.productPrice}>
                  ${product.price.toFixed(2)}
                </span>
                <div className={styles.productMeta}>
                  {product.size && (
                    <span className={styles.metaTag}>
                      {product.size.abbreviation || product.size.name}
                    </span>
                  )}
                  {product.colors?.map(
                    (c) =>
                      c.color?.hex && (
                        <span
                          key={c._id}
                          className={styles.colorDot}
                          style={{ backgroundColor: c.color.hex }}
                          title={c.name}
                        />
                      ),
                  )}
                  {product.categories?.map((cat) => (
                    <span key={cat._id} className={styles.metaTag}>
                      {cat.category}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.btnSecondary}
                onClick={onClose}
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                className={styles.btnPrimary}
                onClick={handleSell}
                disabled={loading}
              >
                {loading ? "Vendiendo..." : "Vender"}
              </button>
            </div>
          </div>
        ) : (
          <div className={styles.phase}>
            <div className={styles.successIcon}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20,6 9,17 4,12" />
              </svg>
            </div>
            <h2 className={styles.title}>Producto Vendido</h2>
            <p className={styles.subtitle}>
              El producto ha sido eliminado del inventario correctamente.
            </p>

            <div className={styles.productCard}>
              {product.imageUrl && (
                <div className={styles.thumbWrapper}>
                  <img
                    src={product.imageUrl}
                    alt={product.imageAlt || ""}
                    className={styles.thumb}
                  />
                </div>
              )}
              <div className={styles.productInfo}>
                <span className={styles.productTitle}>{product.title}</span>
                <code className={styles.productIdHighlight}>
                  {product._id}
                </code>
                <span className={styles.productPrice}>
                  ${product.price.toFixed(2)}
                </span>
                <div className={styles.productMeta}>
                  {product.size && (
                    <span className={styles.metaTag}>
                      {product.size.abbreviation || product.size.name}
                    </span>
                  )}
                  {product.colors?.map(
                    (c) =>
                      c.color?.hex && (
                        <span
                          key={c._id}
                          className={styles.colorDot}
                          style={{ backgroundColor: c.color.hex }}
                          title={c.name}
                        />
                      ),
                  )}
                  {product.categories?.map((cat) => (
                    <span key={cat._id} className={styles.metaTag}>
                      {cat.category}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.actions}>
              <button
                className={styles.btnRevert}
                onClick={handleRevert}
                disabled={loading}
              >
                {loading ? "Revirtiendo..." : "Revertir Venta"}
              </button>
              <button
                className={styles.btnPrimary}
                onClick={handleConfirm}
              >
                Confirmar
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
