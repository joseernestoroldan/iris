"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import type { Color, Category } from "@/types/queryTypes"
import styles from "./ProductFilterBar.module.css"

interface ProductFilterBarProps {
  sizes: string[]
  colors: Color[]
  categories: Category[]
  selectedSizes: Set<string>
  selectedColorIds: Set<string>
  selectedCategoryIds: Set<string>
  onSizeToggle: (size: string) => void
  onColorToggle: (colorId: string) => void
  onCategoryToggle: (categoryId: string) => void
  onReset: () => void
}

type DropdownKey = "sizes" | "colors" | "categories"

export default function ProductFilterBar({
  sizes,
  colors,
  categories,
  selectedSizes,
  selectedColorIds,
  selectedCategoryIds,
  onSizeToggle,
  onColorToggle,
  onCategoryToggle,
  onReset,
}: ProductFilterBarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null)
  const barRef = useRef<HTMLDivElement>(null)

  const hasAnyFilter =
    selectedSizes.size > 0 ||
    selectedColorIds.size > 0 ||
    selectedCategoryIds.size > 0

  const toggleDropdown = useCallback((key: DropdownKey) => {
    setOpenDropdown((prev) => (prev === key ? null : key))
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const renderDropdown = () => {
    switch (openDropdown) {
      case "sizes":
        return (
          <div className={styles.dropdown}>
            {sizes.length === 0 && (
              <span className={styles.emptyDropdown}>Sin tallas</span>
            )}
            {sizes.map((s) => (
              <label key={s} className={styles.item}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={selectedSizes.has(s)}
                  onChange={() => onSizeToggle(s)}
                />
                <span className={styles.itemLabel}>{s}</span>
              </label>
            ))}
          </div>
        )
      case "colors":
        return (
          <div className={styles.dropdown}>
            {colors.length === 0 && (
              <span className={styles.emptyDropdown}>Sin colores</span>
            )}
            {colors.map((c) => (
              <label key={c._id} className={styles.item}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={selectedColorIds.has(c._id)}
                  onChange={() => onColorToggle(c._id)}
                />
                {c.color?.hex && (
                  <span
                    className={styles.colorDot}
                    style={{ backgroundColor: c.color.hex }}
                  />
                )}
                <span className={styles.itemLabel}>{c.name}</span>
              </label>
            ))}
          </div>
        )
      case "categories":
        return (
          <div className={styles.dropdown}>
            {categories.length === 0 && (
              <span className={styles.emptyDropdown}>Sin categor&iacute;as</span>
            )}
            {categories.map((cat) => (
              <label key={cat._id} className={styles.item}>
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={selectedCategoryIds.has(cat._id)}
                  onChange={() => onCategoryToggle(cat._id)}
                />
                <span className={styles.itemLabel}>{cat.category}</span>
              </label>
            ))}
          </div>
        )
      default:
        return null
    }
  }

  const badge = (count: number) =>
    count > 0 ? (
      <span className={styles.badge}>{count}</span>
    ) : null

  return (
    <div className={styles.bar} ref={barRef}>
      <div className={styles.pills}>
        <button
          className={`${styles.pill} ${selectedSizes.size > 0 ? styles.pillActive : ""}`}
          onClick={() => toggleDropdown("sizes")}
        >
          Tallas
          {badge(selectedSizes.size)}
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${styles.chevron} ${openDropdown === "sizes" ? styles.chevronOpen : ""}`}
          >
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </button>

        <button
          className={`${styles.pill} ${selectedColorIds.size > 0 ? styles.pillActive : ""}`}
          onClick={() => toggleDropdown("colors")}
        >
          Colores
          {badge(selectedColorIds.size)}
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${styles.chevron} ${openDropdown === "colors" ? styles.chevronOpen : ""}`}
          >
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </button>

        <button
          className={`${styles.pill} ${selectedCategoryIds.size > 0 ? styles.pillActive : ""}`}
          onClick={() => toggleDropdown("categories")}
        >
          Categor&iacute;as
          {badge(selectedCategoryIds.size)}
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`${styles.chevron} ${openDropdown === "categories" ? styles.chevronOpen : ""}`}
          >
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </button>

        {hasAnyFilter && (
          <button className={styles.resetBtn} onClick={onReset}>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Limpiar
          </button>
        )}
      </div>

      {openDropdown && (
        <div className={styles.dropdownWrapper}>{renderDropdown()}</div>
      )}
    </div>
  )
}
