"use client"
import { useEffect, useState } from 'react'

export default function Review() {
  const [words, setWords] = useState([])
  const [idx, setIdx] = useState(0)

  async function load() {
    const res = await fetch('/api/words')
    const data = await res.json()
    // sort by errors desc
    data.sort((a,b)=> (b.errors||0) - (a.errors||0))
    setWords(data)
  }

  useEffect(()=>{ load() }, [])

  async function respond(delta) {
    const w = words[idx]
    await fetch('/api/words/modify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ word: w.word, delta }) })
    // move to next
    setIdx(i => Math.min(i+1, words.length-1))
    load()
  }

  if (words.length === 0) return <p className="text-sm text-slate-500">单词本为空，先导入并标记生词。</p>

  const w = words[idx]
  return (
    <div>
      <h2 className="text-lg font-medium">复习模式</h2>
      <div className="mt-6 flex justify-center">
        <div className="card w-full max-w-2xl">
          <div className="text-4xl font-bold">{w.word}</div>
          <div className="mt-2 text-sm text-slate-500">{w.phonetic}</div>
          <div className="mt-3">{w.meaning}</div>
          <div className="mt-3 text-sm text-slate-600">例句：{(w.examples||[]).slice(0,2).join(' / ')}</div>
          <div className="mt-4 flex gap-3">
            <button className="px-5 py-2 bg-green-600 text-white rounded" onClick={()=>respond(-1)}>我记得了（减少易错）</button>
            <button className="px-5 py-2 bg-red-600 text-white rounded" onClick={()=>respond(1)}>我还不会（增加易错）</button>
          </div>
        </div>
      </div>
      <div className="mt-3 text-sm text-slate-500">{idx+1}/{words.length} — 按易错次数排序</div>
    </div>
  )
}
