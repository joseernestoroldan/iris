"use client";
import {memo} from "react";
import styles from "./PriceField.module.css";

interface PriceFieldProps {
  value: number | "";
  onChange: (value: number | "") => void;
}

const PriceField = ({ value, onChange }: PriceFieldProps) => (
  <div className={styles.field}>
    <label className={styles.label}>Precio</label>
    <div className={styles.wrapper}>
      <span className={styles.currency}>$</span>
      <input
        type="number"
        className={styles.input}
        placeholder="0.00"
        min={0}
        step={0.01}
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          onChange(v === "" ? "" : Number(v));
        }}
      />
    </div>
  </div>
);

export default memo(PriceField);
