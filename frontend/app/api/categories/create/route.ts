import {NextRequest, NextResponse} from 'next/server'
import {writeClient} from '@/lib/sanityWriteClient'

export async function POST(request: NextRequest) {
  try {
    const {category, description} = await request.json()
    if (!category) {
      return NextResponse.json({error: 'Category name is required'}, {status: 400})
    }
    const doc = await writeClient.create({
      _type: 'categories',
      category,
      ...(description ? {description} : {}),
    })
    return NextResponse.json(doc, {status: 201})
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to create category'
    return NextResponse.json({error: message}, {status: 500})
  }
}
