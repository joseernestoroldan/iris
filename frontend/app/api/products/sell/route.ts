import {NextRequest, NextResponse} from 'next/server'
import {writeClient} from '@/lib/sanityWriteClient'

export async function POST(request: NextRequest) {
  try {
    const {id} = await request.json()

    if (!id) {
      return NextResponse.json({error: 'Product ID is required'}, {status: 400})
    }

    await writeClient.delete(id)
    return NextResponse.json({success: true})
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to sell product'
    return NextResponse.json({error: message}, {status: 500})
  }
}
