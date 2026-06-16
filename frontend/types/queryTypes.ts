export interface SanityImageHotspot {
  x: number
  y: number
  width: number
  height: number
}

export interface SanityImageCrop {
  top: number
  bottom: number
  left: number
  right: number
}

export interface SanityColor {
  _type: 'color'
  hex: string
  rgb: { r: number; g: number; b: number; a: number }
  hsl: { h: number; s: number; l: number; a: number }
  alpha: number
}

export interface PortableTextBlock {
  _key: string
  _type: 'block'
  children: {
    _key: string
    _type: string
    marks: string[]
    text: string
  }[]
  markDefs: {
    _key: string
    _type: string
    [key: string]: unknown
  }[]
  style: string
  listItem?: string
  level?: number
}

export interface Size {
  _id: string
  _type: 'sizes'
  name: string
  abbreviation: string
}

export interface Color {
  _id: string
  _type: 'colors'
  name: string
  color: SanityColor | null
}

export interface Category {
  _id: string
  _type: 'categories'
  category: string
  description?: string | null
}

export interface ProductGroup {
  title: string
  price: number
  imageUrl: string | null
  imageAlt: string | null
  imageHotspot: SanityImageHotspot | null
  imageCrop: SanityImageCrop | null
  sizes: Size[]
  colors: Color[]
  categories: Category[]
}

export interface Product {
  _id: string
  _type: 'products'
  _createdAt: string
  _updatedAt: string
  title: string
  price: number
  imageUrl: string | null
  imageAlt: string | null
  imageHotspot: SanityImageHotspot | null
  imageCrop: SanityImageCrop | null
  description: PortableTextBlock[] | null
  size: Size | null
  colors: Color[] | null
  categories: Category[] | null
}

export interface ColorCombo {
  colors: Color[]
  count: number
}

export interface SizeCount {
  size: Size
  count: number
}

export interface StockGroup {
  title: string
  imageUrl: string | null
  imageAlt: string | null
  imageHotspot: SanityImageHotspot | null
  imageCrop: SanityImageCrop | null
  totalCount: number
  colorCombos: ColorCombo[]
  sizeCounts: SizeCount[]
}
