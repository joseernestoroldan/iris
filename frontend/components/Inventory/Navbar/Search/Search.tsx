"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { filterProducts } from "@/data/filters/filterProducts";
import type { Product } from "@/types/queryTypes";
import styles from "./Search.module.css";

interface SearchProps {
  products: Product[];
  onSearchChange: (query: string) => void;
}

const Search = ({ products, onSearchChange }: SearchProps) => {
  const [inputValue, setInputValue] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDropdownClosing, setIsDropdownClosing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current) {
      clearTimeout(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
  }, [])

  const startFadeTimer = useCallback(() => {
    clearFadeTimer()
    fadeTimerRef.current = setTimeout(() => {
      setIsDropdownClosing(true)
      setTimeout(() => {
        setIsDropdownOpen(false)
        setIsDropdownClosing(false)
      }, 200)
    }, 3000)
  }, [clearFadeTimer])

  const suggestions = inputValue.trim()
    ? filterProducts(products, inputValue)
    : [];

  useEffect(() => {
    const handler = setTimeout(() => onSearchChange(inputValue), 300);
    return () => clearTimeout(handler);
  }, [inputValue, onSearchChange]);

  useEffect(() => {
    return () => clearFadeTimer()
  }, [clearFadeTimer])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (activeIndex >= 0 && listRef.current) {
      const activeItem = listRef.current.children[activeIndex] as HTMLElement;
      activeItem?.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex]);

  const handleSelect = useCallback((title: string) => {
    setInputValue(title);
    onSearchChange(title);
    setIsDropdownOpen(false);
    setActiveIndex(-1);
  }, [onSearchChange]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isDropdownOpen || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((prev) =>
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case "Enter":
        e.preventDefault();
        if (activeIndex >= 0 && suggestions[activeIndex]) {
          handleSelect(suggestions[activeIndex].title);
        }
        break;
      case "Escape":
        setIsDropdownOpen(false);
        setActiveIndex(-1);
        break;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    setIsDropdownOpen(true);
    setIsDropdownClosing(false);
    setActiveIndex(-1);
    startFadeTimer();
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <input
        type="text"
        placeholder="Buscar por título o código..."
        className={styles.searchInput}
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          if (inputValue.trim()) {
            setIsDropdownOpen(true)
            setIsDropdownClosing(false)
            startFadeTimer()
          }
        }}
        role="combobox"
        aria-expanded={isDropdownOpen}
        aria-controls="search-dropdown"
        aria-autocomplete="list"
      />

      {(isDropdownOpen || isDropdownClosing) && suggestions.length > 0 && (
        <ul className={`${styles.dropdown} ${isDropdownClosing ? styles.dropdownClosing : ""}`} ref={listRef} role="listbox" id="search-dropdown">
          {suggestions.map((product, index) => (
            <li
              key={product._id}
              className={`${styles.dropdownItem} ${
                index === activeIndex ? styles.dropdownItemActive : ""
              }`}
              onClick={() => handleSelect(product.title)}
              role="option"
              aria-selected={index === activeIndex}
            >
              <div className={styles.dropdownItemMain}>
                <span className={styles.dropdownTitle}>{product.title}</span>
                <span className={styles.dropdownCode}>{product._id}</span>
              </div>
              <div className={styles.dropdownItemMeta}>
                <span className={styles.dropdownPrice}>${product.price.toFixed(2)}</span>
                {product.colors && product.colors.length > 0 && (
                  <div className={styles.dropdownColors}>
                    {product.colors.map((color) =>
                      color.color?.hex ? (
                        <span
                          key={color._id}
                          className={styles.colorDot}
                          style={{ backgroundColor: color.color.hex }}
                          title={color.name}
                        />
                      ) : null
                    )}
                  </div>
                )}
                {product.size && (
                  <div className={styles.dropdownSizes}>
                    <span className={styles.sizeTag} title={product.size.name}>
                      {product.size.abbreviation || product.size.name}
                    </span>
                  </div>
                )}
                {product.categories && product.categories.length > 0 && (
                  <div className={styles.dropdownCategories}>
                    {product.categories.map((cat) => (
                      <span key={cat._id} className={styles.categoryTag}>
                        {cat.category}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Search;
