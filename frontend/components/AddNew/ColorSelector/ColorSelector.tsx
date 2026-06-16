"use client";
import {memo, useState, useRef, useEffect} from "react";
import styles from "./ColorSelector.module.css";

interface ColorItem {
  _id: string;
  name: string;
  color: {hex: string} | null;
}

interface ColorSelectorProps {
  items: ColorItem[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  onCreate: (name: string, hex: string) => Promise<{_id: string}>;
}

const ColorSelector = ({items, selectedIds, onChange, onCreate}: ColorSelectorProps) => {
  const [open, setOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newHex, setNewHex] = useState("#ffffff");
  const [creating, setCreating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setAdding(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleColor = (id: string) => {
    const next = selectedIds.includes(id)
      ? selectedIds.filter((i) => i !== id)
      : [...selectedIds, id];
    onChange(next);
  };

  const handleCreate = async () => {
    if (!newName.trim() || !newHex) return;
    setCreating(true);
    try {
      const result = await onCreate(newName.trim(), newHex);
      onChange([...selectedIds, result._id]);
      setNewName("");
      setNewHex("#ffffff");
      setAdding(false);
    } catch {
      // handled upstream
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className={styles.field} ref={containerRef}>
      <label className={styles.label}>Colores</label>

      <button
        type="button"
        className={styles.trigger}
        onClick={() => {
          setOpen(!open);
          setAdding(false);
        }}
      >
        <div className={styles.triggerCircles}>
          {selectedIds.length > 0 ? (
            items
              .filter((c) => selectedIds.includes(c._id))
              .map((c) => (
                <span
                  key={c._id}
                  className={styles.miniCircle}
                  style={{backgroundColor: c.color?.hex || "#ccc"}}
                  title={c.name}
                />
              ))
          ) : (
            <span className={styles.placeholder}>Seleccionar colores</span>
          )}
        </div>
        <span className={styles.count}>{selectedIds.length > 0 ? selectedIds.length : ""}</span>
        <span className={`${styles.arrow} ${open ? styles.arrowUp : ""}`}>▾</span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.grid}>
            {items.length === 0 && (
              <div className={styles.empty}>No hay colores disponibles</div>
            )}
            {items.map((color) => {
              const isSelected = selectedIds.includes(color._id);
              return (
                <button
                  key={color._id}
                  type="button"
                  className={`${styles.colorItem} ${isSelected ? styles.colorItemSelected : ""}`}
                  onClick={() => toggleColor(color._id)}
                  title={color.name}
                >
                  <span
                    className={styles.circle}
                    style={{backgroundColor: color.color?.hex || "#ccc"}}
                  />
                  <span className={styles.colorName}>{color.name}</span>
                  {isSelected && <span className={styles.checkMark}>✓</span>}
                </button>
              );
            })}
          </div>

          {!adding ? (
            <button
              type="button"
              className={styles.addBtn}
              onClick={() => setAdding(true)}
            >
              + Añadir color
            </button>
          ) : (
            <div className={styles.addForm}>
              <div className={styles.addRow}>
                <input
                  type="text"
                  className={styles.addInput}
                  placeholder="Nombre del color"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
                <input
                  type="color"
                  className={styles.colorPicker}
                  value={newHex}
                  onChange={(e) => setNewHex(e.target.value)}
                />
              </div>
              <div className={styles.addActions}>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={() => {
                    setAdding(false);
                    setNewName("");
                    setNewHex("#ffffff");
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className={styles.saveBtn}
                  onClick={handleCreate}
                  disabled={creating || !newName.trim()}
                >
                  {creating ? "Guardando..." : "Guardar"}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default memo(ColorSelector);
