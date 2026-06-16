"use client"
import Toggle from "./Toggle/Toggle"

interface MenuProps {
  view: "grid" | "list"
  onViewChange: (view: "grid" | "list") => void
}

const Menu = ({ view, onViewChange }: MenuProps) => {
  return <Toggle view={view} onViewChange={onViewChange} />
}

export default Menu
