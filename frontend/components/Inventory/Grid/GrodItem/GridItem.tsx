import Link from "next/link"
import { ProductGroup } from "@/types/queryTypes"
import styles from "./GridItem.module.css"

const GridItem = ({ group, index }: { group: ProductGroup; index: number }) => {
  return (
    <Link
      href={`/inventory/${encodeURIComponent(group.title)}`}
      className={styles.card}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={styles.imageWrapper}>
        <img
          src={group.imageUrl || "/placeholder.svg"}
          alt={group.imageAlt || ""}
          className={styles.image}
          style={{
            objectPosition: group.imageHotspot
              ? `${group.imageHotspot.x * 100}% ${group.imageHotspot.y * 100}%`
              : "center",
            ...(group.imageCrop && {
              clipPath:
                `inset(${group.imageCrop.top * 100}% ${group.imageCrop.right * 100}% ` +
                `${group.imageCrop.bottom * 100}% ${group.imageCrop.left * 100}%)`,
            }),
          }}
        />
      </div>

      <span className={styles.title}>{group.title}</span>
      <span className={styles.price}>${group.price.toFixed(2)}</span>

      {group.colors.length === 1 && group.colors[0].color?.hex ? (
        <span
          className={styles.colorDot}
          style={{ backgroundColor: group.colors[0].color.hex }}
          title={group.colors[0].name}
        />
      ) : group.colors.length > 1 ? (
        <div className={styles.metadataContainer}>
          {group.colors.map((c) =>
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
      ) : null}

      {group.sizes.length > 0 && (
        <div className={styles.sizesWrapper}>
          {group.sizes.map((s) => (
            <span key={s._id} className={styles.sizeTag}>
              {s.abbreviation || s.name}
            </span>
          ))}
        </div>
      )}

      {group.categories.length > 0 && (
        <div className={styles.categoriesWrapper}>
          {group.categories.map((c) => (
            <span key={c._id} className={styles.categoryTag}>
              {c.category}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}

export default GridItem
