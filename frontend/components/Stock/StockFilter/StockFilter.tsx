"use client"
import { useState, useMemo } from "react"
import type { StockGroup } from "@/types/queryTypes"
import StockGrid from "../StockGrid/StockGrid"
import styles from "./StockFilter.module.css"

const StockFilter = ({ groups }: { groups: StockGroup[] }) => {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    if (!query.trim()) return groups
    const q = query.toLowerCase().trim()
    return groups.filter((g) => {
      if (g.title.toLowerCase().includes(q)) return true
      for (const combo of g.colorCombos) {
        if (combo.colors.some((c) => c.name.toLowerCase().includes(q))) {
          return true
        }
      }
      for (const sc of g.sizeCounts) {
        const label = sc.size.abbreviation || sc.size.name
        if (label.toLowerCase().includes(q)) return true
      }
      return false
    })
  }, [groups, query])

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <input
          type="text"
          placeholder="Buscar por título, color o talla..."
          className={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <StockGrid groups={filtered} />
    </div>
  )
}

export default StockFilter
