import styles from "./page.module.css";
import Gallery from "@/components/Inventory/Gallery/Gallery";
import { getAllProducts } from "@/client";
import { testProducts } from "@/utils/testProducts";
const InventoryPage = async () => {
  const { data: products, error } = await getAllProducts();

  if (!products || products.length === 0) {
    return (
      <div className={styles.container}>
        <p className={styles.noProductsTag}>
          No Products Found! Test Data Shown.
        </p>
        <Gallery products={testProducts} />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Gallery products={products} />
    </div>
  );
};
export default InventoryPage;
