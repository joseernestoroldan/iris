export const productFields = `
  _id,
  _type,
  _createdAt,
  _updatedAt,
  title,
  price,
  "imageUrl": image.asset->url,
  "imageAlt": image.alt,
  "imageHotspot": image.hotspot,
  "imageCrop": image.crop,
  description,
  size->,
  colors[]->,
  categories[]->
`

export function getProducts(): string {
  return `*[_type == "products"] { ${productFields} }`
}

export function getProductById(id: string): string {
  return `*[_type == "products" && _id == "${id}"] [0] { ${productFields} }`
}

export function getColors(): string {
  return `*[_type == "colors"] { _id, name, color }`
}

export function getCategories(): string {
  return `*[_type == "categories"] { _id, category, description }`
}

export function getSizes(): string {
  return `*[_type == "sizes"] { _id, name, abbreviation }`
}

export function getProductsByTitle(title: string): string {
  const escaped = title.replace(/"/g, '\\"')
  return `*[_type == "products" && title == "${escaped}"] | order(_createdAt asc) { ${productFields} }`
}
