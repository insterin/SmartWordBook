"use client"
import { useEffect, useState } from 'react'

export default function WordModal({ word, onClose, onSaved }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!word) return
    setLoading(true)
    fetch('/api/mimo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ word })
    }).then(r => r.json()).then(d => { setData(d); setLoading(false) })
  }, [word])

  async function save(isError = true) {
    if (!data) return
    await fetch('/api/words', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ word: data.word, phonetic: data.phonetic, meaning: data.meaning, examples: data.examples, isError }) })
    onSaved && onSaved()
    onClose()
  }

  if (!word) return null

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-lg max-w-2xl w-full shadow-lg overflow-hidden">
        <div className="p-4 border-b dark:border-slate-700 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-semibold">{word}</h3>
            <div className="text-sm text-slate-500">单词释义与例句</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-sm text-slate-600">{data?.phonetic}</div>
            <button onClick={onClose} className="px-2 py-1 border rounded">关闭</button>
          </div>
        </div>
        <div className="p-4">
          {loading && <p className="text-sm">加载中...</p>}
          {data && (
            <div className="space-y-3">
              <div><strong>释义：</strong><span className="ml-2">{data.meaning}</span></div>
              <div>
                <strong>例句：</strong>
                <ul className="list-inside list-decimal ml-4 space-y-1 text-sm mt-1">
                  {data.examples.map((ex, i) => <li key={i} className="text-sm">{ex}</li>)}
                </ul>
              </div>
              <div className="flex gap-2 mt-4">
                <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={() => save(true)}>标记为不认识（加入单词本）</button>
                <button className="px-4 py-2 border rounded" onClick={() => save(false)}>加入但不增加易错</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
