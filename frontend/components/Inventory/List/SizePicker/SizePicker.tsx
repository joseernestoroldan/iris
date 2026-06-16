"use client"
import { useState, useRef, useCallback } from "react"
import styles from "./SizePicker.module.css"

const SIZE_LABELS = ["XS", "S", "M", "L", "XL"]
const SIZE_NAMES = ["Extra Small", "Small", "Medium", "Large", "Extra Large"]

interface SizePickerProps {
  sizeIndex: number
  onChange: (index: number) => void
}

export const SizePicker = ({ sizeIndex, onChange }: SizePickerProps) => {
  const [isDragging, setIsDragging] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)

  const getIndexFromPosition = useCallback(
    (clientX: number) => {
      if (!trackRef.current) return sizeIndex
      const rect = trackRef.current.getBoundingClientRect()
      const percent = Math.max(
        0,
        Math.min(1, (clientX - rect.left) / rect.width),
      )
      return Math.round(percent * (SIZE_LABELS.length - 1))
    },
    [sizeIndex],
  )

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true)
      ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
      onChange(getIndexFromPosition(e.clientX))
    },
    [getIndexFromPosition, onChange],
  )

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return
      onChange(getIndexFromPosition(e.clientX))
    },
    [isDragging, getIndexFromPosition, onChange],
  )

  const handlePointerUp = useCallback(() => {
    setIsDragging(false)
  }, [])

  const thumbPercent = (sizeIndex / (SIZE_LABELS.length - 1)) * 100

  return (
    <div className={styles.pickerWrapper}>
      <div className={styles.pickerHeader}>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={styles.pickerIcon}
        >
          <rect x="3" y="3" width="7" height="7" />
          <rect x="14" y="3" width="7" height="7" />
          <rect x="14" y="14" width="7" height="7" />
          <rect x="3" y="14" width="7" height="7" />
        </svg>
        <span className={styles.pickerTitle}>Image Size</span>
        <span className={styles.pickerValue}>{SIZE_NAMES[sizeIndex]}</span>
      </div>

      <div
        className={`${styles.sliderTrackArea} ${isDragging ? styles.sliderDragging : ""}`}
        ref={trackRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className={styles.trackBg} />
        <div
          className={styles.trackFill}
          style={{ width: `${thumbPercent}%` }}
        />
        <div className={styles.ticks}>
          {SIZE_LABELS.map((_, i) => (
            <div
              key={i}
              className={`${styles.tick} ${i <= sizeIndex ? styles.tickActive : ""}`}
              style={{ left: `${(i / (SIZE_LABELS.length - 1)) * 100}%` }}
            />
          ))}
        </div>
        <div
          className={`${styles.thumb} ${isDragging ? styles.thumbActive : ""}`}
          style={{ left: `${thumbPercent}%` }}
        >
          <div className={styles.thumbInner} />
          <div className={styles.thumbGlow} />
        </div>
      </div>

      <div className={styles.sizeLabels}>
        {SIZE_LABELS.map((label, i) => (
          <button
            key={label}
            className={`${styles.sizeLabel} ${i === sizeIndex ? styles.sizeLabelActive : ""}`}
            onClick={() => onChange(i)}
            type="button"
            aria-label={`Set image size to ${SIZE_NAMES[i]}`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
