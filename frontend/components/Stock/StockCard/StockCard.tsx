import type { StockGroup } from "@/types/queryTypes"
import styles from "./StockCard.module.css"

const StockCard = ({ group, index }: { group: StockGroup; index: number }) => {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={styles.imageWrapper}>
        <img
          src={group.imageUrl || "/placeholder.svg"}
          alt={group.imageAlt || group.title}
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

      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.title}>{group.title}</h3>
          <span className={styles.totalBadge}>{group.totalCount} ud</span>
        </div>

        {group.colorCombos.length > 0 && (
          <div className={styles.section}>
            <span className={styles.sectionLabel}>Colores</span>
            <div className={styles.countRow}>
              {group.colorCombos.map((combo, ci) => (
                <span key={ci} className={styles.comboPill}>
                  <span className={styles.comboDots}>
                    {combo.colors.map((c) => (
                      <span
                        key={c._id}
                        className={styles.comboDot}
                        style={{ backgroundColor: c.color?.hex || '#888' }}
                        title={c.name}
                      />
                    ))}
                  </span>
                  {combo.colors.map((c) => c.name).join(', ')}: {combo.count}ud
                </span>
              ))}
            </div>
          </div>
        )}

        {group.sizeCounts.length > 0 && (
          <div className={styles.section}>
            <span className={styles.sectionLabel}>Tallas</span>
            <div className={styles.countRow}>
              {group.sizeCounts.map((sc) => (
                <span key={sc.size._id} className={styles.sizeItem}>
                  <span className={styles.sizeTag}>
                    {sc.size.abbreviation || sc.size.name}
                  </span>
                  {sc.count}ud
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StockCard
