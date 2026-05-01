"use client"
import { useEffect, useState } from 'react'

export default function Wordbook() {
  const [words, setWords] = useState([])
  const [q, setQ] = useState('')

  async function load() {
    const res = await fetch('/api/words')
    const data = await res.json()
    setWords(data)
  }

  useEffect(() => { load() }, [])

  function exportCSV() {
    const header = ['word,phonetic,meaning,examples,appearances,errors']
    const rows = words.map(w => `${w.word.replace(/,/g,'')},${w.phonetic||''},"${(w.meaning||'').replace(/"/g,'""')}","${(w.examples||[]).join(' | ').replace(/"/g,'""')}",${w.appearances||0},${w.errors||0}`)
    const csv = header.concat(rows).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'wordbook.csv'; a.click(); URL.revokeObjectURL(url)
  }

  const filtered = words.filter(w => w.word.toLowerCase().includes(q.toLowerCase()))

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input className="border px-3 py-2 rounded w-1/3" placeholder="搜索单词" value={q} onChange={e=>setQ(e.target.value)} />
        <button className="px-4 py-2 bg-sky-600 text-white rounded" onClick={exportCSV}>导出 CSV</button>
      </div>

      <div className="overflow-x-auto border rounded">
        <table className="w-full min-w-[700px]">
          <thead className="bg-slate-50 dark:bg-slate-800">
            <tr className="text-left"><th className="px-4 py-3">单词</th><th className="px-4 py-3">音标</th><th className="px-4 py-3">释义</th><th className="px-4 py-3">例句</th><th className="px-4 py-3">出现</th><th className="px-4 py-3">易错</th></tr>
          </thead>
          <tbody>
            {filtered.map((w,i)=> (
              <tr key={w.word} className={i%2===0? 'bg-white dark:bg-slate-900':'bg-slate-50 dark:bg-slate-800'}>
                <td className="px-4 py-3 font-medium">{w.word}</td>
                <td className="px-4 py-3 text-sm text-slate-500">{w.phonetic}</td>
                <td className="px-4 py-3 text-sm">{w.meaning}</td>
                <td className="px-4 py-3 text-sm">{(w.examples||[]).slice(0,2).join(' / ')}</td>
                <td className="px-4 py-3">{w.appearances||0}</td>
                <td className="px-4 py-3">{w.errors||0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
