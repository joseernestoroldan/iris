"use client"
import { CiGrid41 } from "react-icons/ci"
import { MdOutlineFormatListBulleted } from "react-icons/md"
import styles from "./Toggle.module.css"

interface ToggleProps {
  view: "grid" | "list"
  onViewChange: (view: "grid" | "list") => void
}

const Toggle = ({ view, onViewChange }: ToggleProps) => {
  return (
    <div className={styles.toggle}>
      <button
        className={`${styles.btn} ${view === "grid" ? styles.active : ""}`}
        onClick={() => onViewChange("grid")}
        aria-label="Vista de Galleria"
      >
        <span className={styles.icon}><CiGrid41 /></span>
        <span className={styles.label}>Galeria</span>
      </button>
      <button
        className={`${styles.btn} ${view === "list" ? styles.active : ""}`}
        onClick={() => onViewChange("list")}
        aria-label="List view"
      >
        <span className={styles.icon}><MdOutlineFormatListBulleted /></span>
        <span className={styles.label}>Lista</span>
      </button>
    </div>
  )
}

export default Toggle
