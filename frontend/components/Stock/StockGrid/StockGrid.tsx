import type { StockGroup } from "@/types/queryTypes"
import StockCard from "../StockCard/StockCard"
import styles from "./StockGrid.module.css"

const StockGrid = ({ groups }: { groups: StockGroup[] }) => {
  if (groups.length === 0) {
    return (
      <div className={styles.empty}>
        <svg className={styles.emptyIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
        <p className={styles.emptyText}>No hay stock disponible</p>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {groups.map((group, index) => (
        <StockCard key={group.title} group={group} index={index} />
      ))}
    </div>
  )
}

export default StockGrid
