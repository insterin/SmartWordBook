import { NextResponse } from 'next/server'
import db from '../../../lib/db'

export async function GET() {
  const rows = await db.getAllWords()
  return NextResponse.json(rows)
}

export async function POST(req) {
  const body = await req.json()
  const { word, phonetic, meaning, examples, isError } = body
  await db.upsertWord({ word, phonetic, meaning, examples, incrementError: !!isError })
  return NextResponse.json({ ok: true })
}
