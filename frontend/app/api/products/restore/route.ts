import {NextRequest, NextResponse} from 'next/server'
import {writeClient} from '@/lib/sanityWriteClient'

export async function POST(request: NextRequest) {
  try {
    const product = await request.json()
    const {_id, _createdAt, _updatedAt, ...rest} = product

    if (!_id) {
      return NextResponse.json({error: 'Product ID is required'}, {status: 400})
    }

    await writeClient.createOrReplace({_id, ...rest})
    return NextResponse.json({success: true})
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to restore product'
    return NextResponse.json({error: message}, {status: 500})
  }
}
