import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'
import type {SanityImageSource} from '@sanity/image-url'
import {unstable_cache} from 'next/cache'
import {
  getProducts,
  getProductById,
  getColors,
  getCategories,
  getSizes,
  getProductsByTitle as getProductsByTitleQuery,
} from '@/data/groqQueries'
import type {Product, Color, Category, Size} from '@/types/queryTypes'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-01',
  useCdn: true,
})

const builder = createImageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

type SanityResult<T> = {
  data: T | null
  error: string | null
}

const cachedSanityFetch = unstable_cache(
  async (query: string) => {
    return await client.fetch(query)
  },
  ['sanity'],
  {revalidate: false},
)

async function sanityFetch<T>(query: string): Promise<SanityResult<T>> {
  try {
    const data = await cachedSanityFetch(query)
    return {data: data as T, error: null}
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Unknown Sanity error'
    return {data: null, error: message}
  }
}

export async function getAllProducts(): Promise<SanityResult<Product[]>> {
  return sanityFetch<Product[]>(getProducts())
}

export async function getProduct(id: string): Promise<SanityResult<Product>> {
  return sanityFetch<Product>(getProductById(id))
}

export async function getAllColors(): Promise<SanityResult<Color[]>> {
  return sanityFetch<Color[]>(getColors())
}

export async function getAllCategories(): Promise<SanityResult<Category[]>> {
  return sanityFetch<Category[]>(getCategories())
}

export async function getAllSizes(): Promise<SanityResult<Size[]>> {
  return sanityFetch<Size[]>(getSizes())
}

export async function getProductsByTitle(title: string): Promise<SanityResult<Product[]>> {
  return sanityFetch<Product[]>(getProductsByTitleQuery(title))
}
