"use client";
import styles from "./Grid.module.css";
import { ProductGroup } from "@/types/queryTypes";
import GridItem from "./GrodItem/GridItem";

const Grid = ({ products }: { products: ProductGroup[] }) => {
  return (
    <div className={styles.grid}>
      {products.map((group, index) => (
        <GridItem key={group.title} group={group} index={index} />
      ))}
    </div>
  )
}
export default Grid