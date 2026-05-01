import { NextResponse } from 'next/server'

export async function POST(req) {
  const { word } = await req.json()
  if (!word) return NextResponse.json({ error: 'missing word' }, { status: 400 })

  const token = process.env.MIMO_TOKEN || ''
  // If no MIMO token provided, return a mocked response suitable for local testing
  if (!token) {
    const mock = {
      word,
      phonetic: '/ˈmɪmə/',
      meaning: `Mock definition for ${word}: (英语) 示例释义。`,
      examples: [
        `This is a mock example sentence containing the word ${word}.`,
        `Another example: The ${word} appeared in the sentence.`
      ]
    }
    return NextResponse.json(mock)
  }

  // Call MiMo API - placeholder; adapt to actual MiMo API contract
  const resp = await fetch('https://api.mimo.ai/v1/word', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ word, target: 'zh-CN', examples: 3 })
  })
  const data = await resp.json()

  // normalize
  const result = {
    word,
    phonetic: data.phonetic || data.pron || '',
    meaning: data.meaning || data.definition || JSON.stringify(data),
    examples: data.examples || []
  }
  return NextResponse.json(result)
}
