"use client";
import Link from "next/link";
import Menu from "./Menu/Menu";
import styles from "./Navbar.module.css";
import Search from "./Search/Search";
import type { Product } from "@/types/queryTypes";

interface NavbarProps {
  products: Product[];
  onSearchChange: (query: string) => void;
  view: "grid" | "list";
  onViewChange: (view: "grid" | "list") => void;
}

const Navbar = ({ products, onSearchChange, view, onViewChange }: NavbarProps) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link className={styles.dashboardLink} href={"/dashboard"}>Dashboard</Link>
        <Menu view={view} onViewChange={onViewChange} />
        <Search
          products={products}
          onSearchChange={onSearchChange}
        />
      </div>
    </nav>
  );
};
export default Navbar;
