import styles from "./page.module.css"
import Link from "next/link"
import StockFilter from "@/components/Stock/StockFilter/StockFilter"
import { getAllProducts } from "@/client"
import { groupStockByTitle } from "@/data/filters/groupStockByTitle"
import { testProducts } from "@/utils/testProducts"

const StockPage = async () => {
  const { data: products, error } = await getAllProducts()

  const source = products && products.length > 0 ? products : testProducts
  const groups = groupStockByTitle(source)

  return (
    <div className={styles.container}>
      <Link href="/dashboard" className={styles.backLink}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15,18 9,12 15,6" />
        </svg>
        Volver al Dashboard
      </Link>

      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heading}>Stock</h1>
          <p className={styles.subtitle}>
            {groups.length} {groups.length === 1 ? "grupo" : "grupos"} de productos
          </p>
        </div>
      </header>

      <StockFilter groups={groups} />
    </div>
  )
}

export default StockPage
