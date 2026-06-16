import Link from "next/link"
import { ProductGroup } from "@/types/queryTypes"
import styles from "./ListItem.module.css"

interface ListItemProps {
  group: ProductGroup
  sizeClass: string
  index: number
}

export const ListItem = ({ group, sizeClass, index }: ListItemProps) => {
  return (
    <Link
      href={`/inventory/${encodeURIComponent(group.title)}`}
      className={`${styles.item} ${styles[sizeClass]}`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      {/* Thumbnail */}
      <div className={styles.imageWrapper}>
        {group.imageUrl ? (
          <img
            src={group.imageUrl}
            alt={group.imageAlt || group.title}
            className={styles.image}
          />
        ) : (
          <div className={styles.placeholder}>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21,15 16,10 5,21" />
            </svg>
          </div>
        )}

        {group.colors.length > 0 && (
          <div className={styles.overlay}>
            <div className={styles.colorSwatches}>
              {group.colors.map(
                (color) =>
                  color.color?.hex && (
                    <span
                      key={color._id}
                      className={styles.colorDot}
                      style={{ backgroundColor: color.color.hex }}
                      title={color.name}
                    />
                  ),
              )}
            </div>
          </div>
        )}
      </div>

      {/* Product info */}
      <div className={styles.info}>
        <div className={styles.infoHeader}>
          <div className={styles.titleGroup}>
            <h3 className={styles.title}>{group.title}</h3>
          </div>
          <span className={styles.price}>
            ${group.price.toFixed(2)}
          </span>
        </div>

        <div className={styles.metaRow}>
          {group.sizes.length > 0 && (
            <div className={styles.sizesList}>
              {group.sizes.map((s) => (
                <span key={s._id} className={styles.sizeBadge}>
                  {s.abbreviation || s.name}
                </span>
              ))}
            </div>
          )}

          {group.categories.length > 0 && (
            <div className={styles.categories}>
              {group.categories.map((cat) => (
                <span key={cat._id} className={styles.categoryBadge}>
                  {cat.category}
                </span>
              ))}
            </div>
          )}

          {group.colors.length > 0 && (
            <div className={styles.colorsList}>
              {group.colors.map(
                (color) =>
                  color.color?.hex && (
                    <span
                      key={color._id}
                      className={styles.colorDotSmall}
                      style={{ backgroundColor: color.color.hex }}
                      title={color.name}
                    />
                  ),
              )}
            </div>
          )}
        </div>
      </div>

      {/* Hover arrow indicator */}
      <div className={styles.arrow}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9,18 15,12 9,6" />
        </svg>
      </div>
    </Link>
  )
}
