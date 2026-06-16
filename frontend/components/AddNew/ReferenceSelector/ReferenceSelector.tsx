"use client";
import {memo, useState, useRef, useEffect} from "react";
import styles from "./ReferenceSelector.module.css";

export interface RefItem {
  _id: string;
  label: string;
}

interface ReferenceSelectorProps {
  label: string;
  items: RefItem[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  multiple?: boolean;
  placeholder: string;
  addLabel: string;
  onCreate: (data: Record<string, string>) => Promise<{_id: string}>;
  createFields: {name: string; label: string; placeholder?: string}[];
}

const ReferenceSelector = ({
  label,
  items,
  selectedIds,
  onChange,
  multiple = false,
  placeholder,
  addLabel,
  onCreate,
  createFields,
}: ReferenceSelectorProps) => {
  const [open, setOpen] = useState(false);
  const [adding, setAdding] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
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

  const selectedLabels = items
    .filter((item) => selectedIds.includes(item._id))
    .map((item) => item.label);

  const toggleItem = (id: string) => {
    if (multiple) {
      const next = selectedIds.includes(id)
        ? selectedIds.filter((i) => i !== id)
        : [...selectedIds, id];
      onChange(next);
    } else {
      onChange([id]);
      setOpen(false);
    }
  };

  const handleCreate = async () => {
    setCreating(true);
    try {
      const result = await onCreate(formData);
      onChange(multiple ? [...selectedIds, result._id] : [result._id]);
      setFormData({});
      setAdding(false);
    } catch {
      // error handled upstream
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className={styles.field} ref={containerRef}>
      <label className={styles.label}>{label}</label>

      <button
        type="button"
        className={styles.trigger}
        onClick={() => {
          setOpen(!open);
          setAdding(false);
        }}
      >
        {selectedLabels.length > 0 ? (
          <span className={styles.selectedText}>
            {multiple
              ? `${selectedLabels.length} seleccionado${selectedLabels.length > 1 ? "s" : ""}`
              : selectedLabels[0]}
          </span>
        ) : (
          <span className={styles.placeholder}>{placeholder}</span>
        )}
        <span className={`${styles.arrow} ${open ? styles.arrowUp : ""}`}>▾</span>
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.list}>
            {items.length === 0 && (
              <div className={styles.empty}>No hay elementos disponibles</div>
            )}
            {items.map((item) => (
              <button
                key={item._id}
                type="button"
                className={`${styles.item} ${selectedIds.includes(item._id) ? styles.itemSelected : ""}`}
                onClick={() => toggleItem(item._id)}
              >
                {multiple && (
                  <span className={`${styles.checkbox} ${selectedIds.includes(item._id) ? styles.checkboxChecked : ""}`}>
                    {selectedIds.includes(item._id) ? "✓" : ""}
                  </span>
                )}
                {item.label}
              </button>
            ))}
          </div>

          {!adding ? (
            <button
              type="button"
              className={styles.addBtn}
              onClick={() => setAdding(true)}
            >
              + {addLabel}
            </button>
          ) : (
            <div className={styles.addForm}>
              {createFields.map((field) => (
                <input
                  key={field.name}
                  type="text"
                  className={styles.addInput}
                  placeholder={field.placeholder || field.label}
                  value={formData[field.name] || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({...prev, [field.name]: e.target.value}))
                  }
                />
              ))}
              <div className={styles.addActions}>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={() => {
                    setAdding(false);
                    setFormData({});
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  className={styles.saveBtn}
                  onClick={handleCreate}
                  disabled={creating}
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

export default memo(ReferenceSelector);
