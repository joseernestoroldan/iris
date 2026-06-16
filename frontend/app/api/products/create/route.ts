import {NextRequest, NextResponse} from 'next/server'
import {writeClient} from '@/lib/sanityWriteClient'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {title, price, description, imageAssetId, hotspot, crop, imageAlt, sizeId, colorIds, categoryIds} = body

    if (!title || price === undefined) {
      return NextResponse.json({error: 'Title and price are required'}, {status: 400})
    }

    const doc: {_type: string; [key: string]: unknown} = {
      _type: 'products',
      title,
      price: Number(price),
    }

    if (imageAssetId) {
      const image: Record<string, unknown> = {
        _type: 'image',
        asset: {_type: 'reference', _ref: imageAssetId},
      }
      if (hotspot) image.hotspot = hotspot
      if (crop) image.crop = crop
      if (imageAlt) image.alt = imageAlt
      doc.image = image
    }

    if (description) doc.description = description
    if (sizeId) doc.size = {_type: 'reference', _ref: sizeId}
    if (colorIds?.length) {
      doc.colors = colorIds.map((id: string) => ({_type: 'reference', _ref: id}))
    }
    if (categoryIds?.length) {
      doc.categories = categoryIds.map((id: string) => ({_type: 'reference', _ref: id}))
    }

    const product = await writeClient.create(doc)
    return NextResponse.json(product, {status: 201})
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to create product'
    return NextResponse.json({error: message}, {status: 500})
  }
}
