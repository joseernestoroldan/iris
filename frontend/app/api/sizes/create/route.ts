import {NextRequest, NextResponse} from 'next/server'
import {writeClient} from '@/lib/sanityWriteClient'

export async function POST(request: NextRequest) {
  try {
    const {name, abbreviation} = await request.json()
    if (!name || !abbreviation) {
      return NextResponse.json({error: 'Name and abbreviation are required'}, {status: 400})
    }
    const doc = await writeClient.create({_type: 'sizes', name, abbreviation})
    return NextResponse.json(doc, {status: 201})
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to create size'
    return NextResponse.json({error: message}, {status: 500})
  }
}
