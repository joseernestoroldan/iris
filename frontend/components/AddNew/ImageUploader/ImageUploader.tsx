"use client";
import {useRef, useState, useCallback} from "react";
import type {SanityImageHotspot, SanityImageCrop} from "@/types/queryTypes";
import styles from "./ImageUploader.module.css";

interface ImageUploaderProps {
  file: File | null;
  preview: string | null;
  hotspot: SanityImageHotspot;
  crop: SanityImageCrop;
  onFileChange: (file: File | null) => void;
  onHotspotChange: (hotspot: SanityImageHotspot) => void;
  onCropChange: (crop: SanityImageCrop) => void;
}

const pct = (v: number) => `${Math.round(v * 100)}%`;
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

type DragType =
  | "crop-top" | "crop-bottom" | "crop-left" | "crop-right"
  | "crop-move"
  | "hotspot-move"
  | "hotspot-nw" | "hotspot-ne" | "hotspot-sw" | "hotspot-se";

const ImageUploader = ({
  file,
  preview,
  hotspot,
  crop,
  onFileChange,
  onHotspotChange,
  onCropChange,
}: ImageUploaderProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(true);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    if (f) {
      onFileChange(f);
    }
  };

  const handleRemove = () => {
    onFileChange(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const applyDrag = useCallback((type: DragType, startX: number, startY: number, startCrop: SanityImageCrop, startHotspot: SanityImageHotspot, e: MouseEvent, rectWidth: number, rectHeight: number) => {
    const dx = (e.clientX - startX) / rectWidth;
    const dy = (e.clientY - startY) / rectHeight;

    switch (type) {
      case "crop-top": {
        onCropChange({...startCrop, top: clamp(startCrop.top + dy, 0, 1 - startCrop.bottom)});
        break;
      }
      case "crop-bottom": {
        onCropChange({...startCrop, bottom: clamp(startCrop.bottom - dy, 0, 1 - startCrop.top)});
        break;
      }
      case "crop-left": {
        onCropChange({...startCrop, left: clamp(startCrop.left + dx, 0, 1 - startCrop.right)});
        break;
      }
      case "crop-right": {
        onCropChange({...startCrop, right: clamp(startCrop.right - dx, 0, 1 - startCrop.left)});
        break;
      }
      case "crop-move": {
        const visW = 1 - startCrop.left - startCrop.right;
        const visH = 1 - startCrop.top - startCrop.bottom;
        const newLeft = clamp(startCrop.left + dx, 0, 1 - visW);
        const newTop = clamp(startCrop.top + dy, 0, 1 - visH);
        onCropChange({left: newLeft, top: newTop, right: 1 - newLeft - visW, bottom: 1 - newTop - visH});
        break;
      }
      case "hotspot-move": {
        onHotspotChange({
          x: clamp(startHotspot.x + dx, 0, 1),
          y: clamp(startHotspot.y + dy, 0, 1),
          width: startHotspot.width,
          height: startHotspot.height,
        });
        break;
      }
      case "hotspot-nw": {
        const nwW = clamp(startHotspot.width - dx, 0.01, 1);
        const nwH = clamp(startHotspot.height - dy, 0.01, 1);
        const nwdW = nwW - startHotspot.width;
        const nwdH = nwH - startHotspot.height;
        onHotspotChange({x: clamp(startHotspot.x + nwdW / 2, 0, 1), y: clamp(startHotspot.y + nwdH / 2, 0, 1), width: nwW, height: nwH});
        break;
      }
      case "hotspot-ne": {
        const neW = clamp(startHotspot.width + dx, 0.01, 1);
        const neH = clamp(startHotspot.height - dy, 0.01, 1);
        const nedW = neW - startHotspot.width;
        const nedH = neH - startHotspot.height;
        onHotspotChange({x: clamp(startHotspot.x + nedW / 2, 0, 1), y: clamp(startHotspot.y + nedH / 2, 0, 1), width: neW, height: neH});
        break;
      }
      case "hotspot-sw": {
        const swW = clamp(startHotspot.width - dx, 0.01, 1);
        const swH = clamp(startHotspot.height + dy, 0.01, 1);
        const swdW = swW - startHotspot.width;
        const swdH = swH - startHotspot.height;
        onHotspotChange({x: clamp(startHotspot.x + swdW / 2, 0, 1), y: clamp(startHotspot.y + swdH / 2, 0, 1), width: swW, height: swH});
        break;
      }
      case "hotspot-se": {
        const seW = clamp(startHotspot.width + dx, 0.01, 1);
        const seH = clamp(startHotspot.height + dy, 0.01, 1);
        const sedW = seW - startHotspot.width;
        const sedH = seH - startHotspot.height;
        onHotspotChange({x: clamp(startHotspot.x + sedW / 2, 0, 1), y: clamp(startHotspot.y + sedH / 2, 0, 1), width: seW, height: seH});
        break;
      }
    }
  }, [onCropChange, onHotspotChange]);

  const startDrag = useCallback((type: DragType, e: React.MouseEvent) => {
    e.preventDefault();
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (!rect) return;
    const {width: rectWidth, height: rectHeight} = rect;
    const startX = e.clientX;
    const startY = e.clientY;
    const startCrop = {...crop};
    const startHotspot = {...hotspot};

    const handleMove = (me: MouseEvent) => {
      applyDrag(type, startX, startY, startCrop, startHotspot, me, rectWidth, rectHeight);
    };

    const handleUp = () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
  }, [crop, hotspot, applyDrag]);

  const range = (label: string, value: number, onChange: (v: number) => void) => (
    <div className={styles.rangeRow}>
      <span className={styles.rangeLabel}>{label}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(value * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className={styles.range}
      />
      <span className={styles.rangeValue}>{Math.round(value * 100)}%</span>
    </div>
  );

  const hLeft = hotspot.x - hotspot.width / 2;
  const hTop = hotspot.y - hotspot.height / 2;

  return (
    <div className={styles.field}>
      <label className={styles.label}>Imagen</label>

      {!preview ? (
        <button
          type="button"
          className={styles.uploadArea}
          onClick={() => inputRef.current?.click()}
        >
          <span className={styles.uploadIcon}>+</span>
          <span className={styles.uploadText}>Seleccionar imagen</span>
        </button>
      ) : (
        <div className={styles.previewArea}>
          <div className={styles.imageWrapper} ref={wrapperRef}>
            <img src={preview} alt="Preview" className={styles.preview} />

            <div className={styles.cropOverlay}>
              <div className={styles.cropMaskTop} style={{height: pct(crop.top)}} />
              <div className={styles.cropMidRow}>
                <div className={styles.cropMaskSide} style={{width: pct(crop.left)}} />
                <div
                  className={styles.cropRegion}
                  onMouseDown={(e) => startDrag("crop-move", e)}
                >
                  <div className={styles.cropHandleTop} style={{cursor: "ns-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("crop-top", e); }} />
                  <div className={styles.cropHandleBottom} style={{cursor: "ns-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("crop-bottom", e); }} />
                  <div className={styles.cropHandleLeft} style={{cursor: "ew-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("crop-left", e); }} />
                  <div className={styles.cropHandleRight} style={{cursor: "ew-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("crop-right", e); }} />

                  <div
                    className={styles.hotspotRect}
                    style={{left: pct(hLeft), top: pct(hTop), width: pct(hotspot.width), height: pct(hotspot.height)}}
                  >
                    <span className={styles.hotspotCross} style={{left: pct(0.5), top: pct(0.5)}} onMouseDown={(e) => { e.stopPropagation(); startDrag("hotspot-move", e); }} />
                    <div className={styles.hotspotCorner} style={{top: 0, left: 0, cursor: "nwse-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("hotspot-nw", e); }} />
                    <div className={styles.hotspotCorner} style={{top: 0, right: 0, cursor: "nesw-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("hotspot-ne", e); }} />
                    <div className={styles.hotspotCorner} style={{bottom: 0, left: 0, cursor: "nesw-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("hotspot-sw", e); }} />
                    <div className={styles.hotspotCorner} style={{bottom: 0, right: 0, cursor: "nwse-resize"}} onMouseDown={(e) => { e.stopPropagation(); startDrag("hotspot-se", e); }} />
                  </div>
                </div>
                <div className={styles.cropMaskSide} style={{width: pct(crop.right)}} />
              </div>
              <div className={styles.cropMaskBottom} style={{height: pct(crop.bottom)}} />
            </div>
          </div>

          <div className={styles.toolbarRow}>
            <button
              type="button"
              className={styles.expandBtn}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Ocultar ajustes" : "Ajustar encuadre"}
            </button>
            <button
              type="button"
              className={styles.removeBtn}
              onClick={handleRemove}
            >
              Eliminar
            </button>
          </div>

          {expanded && (
            <div className={styles.adjustments}>
              <div className={styles.sectionTitle}>Punto focal (hotspot)</div>
              {range("X", hotspot.x, (v) => onHotspotChange({...hotspot, x: v}))}
              {range("Y", hotspot.y, (v) => onHotspotChange({...hotspot, y: v}))}
              {range("Ancho", hotspot.width, (v) => onHotspotChange({...hotspot, width: v}))}
              {range("Alto", hotspot.height, (v) => onHotspotChange({...hotspot, height: v}))}

              <div className={styles.sectionTitle}>Recorte (crop)</div>
              {range("Superior", crop.top, (v) => onCropChange({...crop, top: v}))}
              {range("Inferior", crop.bottom, (v) => onCropChange({...crop, bottom: v}))}
              {range("Izquierdo", crop.left, (v) => onCropChange({...crop, left: v}))}
              {range("Derecho", crop.right, (v) => onCropChange({...crop, right: v}))}
            </div>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className={styles.hiddenInput}
      />
    </div>
  );
};

export default ImageUploader;
