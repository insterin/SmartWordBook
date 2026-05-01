import { NextResponse } from 'next/server'
import db from '../../../../lib/db'

export async function POST(req) {
  const { word, delta } = await req.json()
  if (!word || typeof delta !== 'number') return NextResponse.json({ error: 'invalid' }, { status: 400 })
  const updated = await db.modifyErrors(word, delta)
  return NextResponse.json({ ok: true, updated })
}
