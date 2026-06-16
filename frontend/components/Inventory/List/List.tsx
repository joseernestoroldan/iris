"use client"
import { useState } from "react"
import { ProductGroup } from "@/types/queryTypes"
import { SizePicker } from "./SizePicker/SizePicker"
import { ListItem } from "./ListItem/ListItem"
import styles from "./List.module.css"

const SIZE_CLASSES = ["xs", "sm", "md", "lg", "xl"]

interface ListProps {
  groups: ProductGroup[]
}

const List = ({ groups }: ListProps) => {
  const [sizeIndex, setSizeIndex] = useState(1)

  return (
    <section className={styles.container}>
      <div className={styles.toolbar}>
        <SizePicker sizeIndex={sizeIndex} onChange={setSizeIndex} />

        <div className={styles.resultCount}>
          <span className={styles.resultNumber}>{groups.length}</span>
          <span className={styles.resultLabel}>
            {groups.length === 1 ? "articulo" : "articulos"}
          </span>
        </div>
      </div>

      {groups.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <p className={styles.emptyTitle}>No results found</p>
          <p className={styles.emptySubtitle}>
            No groups match the current filters.
          </p>
        </div>
      ) : (
        <div className={styles.list}>
          {groups.map((group, index) => (
            <ListItem
              key={group.title}
              group={group}
              sizeClass={SIZE_CLASSES[sizeIndex]}
              index={index}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default List
