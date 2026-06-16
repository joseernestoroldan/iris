import MyInventarySVG from "@/components/SVGs/MyInventarySVG";
import styles from "./page.module.css";
import AddNewSVG from "@/components/SVGs/AddNewSVG";
import StockSVG from "@/components/SVGs/StockSVG";
import DashboardLink from "@/components/DashboardLink/DashboardLink";
const DashboardPage = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <DashboardLink href="/inventory" label="Mi Inventario">
          <MyInventarySVG />
        </DashboardLink>
        <DashboardLink href="/add-new" label="Nuevo Producto">
          <AddNewSVG />
        </DashboardLink>
        <DashboardLink href="/stock" label="Stock">
          <StockSVG />
        </DashboardLink>
      </div>
    </div>
  );
};

export default DashboardPage;
