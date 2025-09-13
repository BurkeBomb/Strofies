import { NextResponse } from 'next/server'
import { z } from 'zod'
import { adminDb } from '@/lib/firebaseAdmin'
import { v4 as uuidv4 } from 'uuid'

const schema = z.object({
  title: z.string().min(2),
  poet: z.string().min(2),
  body: z.string().min(10),
  year: z.string().optional(),
  tags: z.string().optional(),
  license: z.enum(['original','cc','excerpt'])
})

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const parsed = schema.parse(data)
    const id = uuidv4()
    const now = new Date().toISOString()
    await adminDb.collection('submissions').doc(id).set({
      ...parsed,
      tags: parsed.tags ? parsed.tags.split(',').map(t=>t.trim()).filter(Boolean) : [],
      status: 'pending',
      createdAt: now
    })
    return NextResponse.json({ ok:true, id })
  } catch (e:any) {
    return NextResponse.json({ ok:false, error: e.message || 'submission failed' }, { status: 400 })
  }
}
