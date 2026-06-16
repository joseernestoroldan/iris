"use client";
import { useState } from "react";
import { filterProducts } from "@/data/filters/filterProducts";
import { groupProductsByTitle } from "@/data/filters/groupProductsByTitle";
import { Product } from "@/types/queryTypes";
import styles from "./Gallery.module.css";
import Navbar from "../Navbar/Navbar";
import List from "../List/List";
import Grid from "../Grid/Grid";

const Gallery = ({ products }: { products: Product[] }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");
  const filteredProducts = filterProducts(products, searchQuery);
  const groupedResults = groupProductsByTitle(filteredProducts);

  return (
    <div className={styles.gallery}>
      <Navbar
        products={products}
        onSearchChange={setSearchQuery}
        view={view}
        onViewChange={setView}
      />
      {view === "grid" ? (
        <Grid products={groupedResults} />
      ) : (
        <List groups={groupedResults} />
      )}
    </div>
  );
};
export default Gallery;