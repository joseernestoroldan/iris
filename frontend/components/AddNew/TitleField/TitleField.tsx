"use client";
import {memo} from "react";
import styles from "./TitleField.module.css";

interface TitleFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const TitleField = ({ value, onChange }: TitleFieldProps) => (
  <div className={styles.field}>
    <label className={styles.label}>Título</label>
    <input
      type="text"
      className={styles.input}
      placeholder="Nombre del producto..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default memo(TitleField);
