"use client"
import { useEffect, useState } from 'react'
import WordModal from '../../components/WordModal'

export default function Reading() {
  const [text, setText] = useState('')
  const [pages, setPages] = useState([])
  const [pageIdx, setPageIdx] = useState(0)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const t = sessionStorage.getItem('importedText') || ''
    setText(t)
  }, [])

  useEffect(() => {
    if (!text) return
    const words = text.split(/\n\n+/).map(p => p.trim()).filter(Boolean)
    setPages(words)
  }, [text])

  function renderParagraph(p) {
    // split into tokens and wrap words
    const tokens = p.split(/(\b[\w']+\b)/)
    return tokens.map((tk, i) => {
      if (/^\b[\w']+\b$/.test(tk)) {
        return <span key={i} className="word-token cursor-pointer text-sky-600 px-0.5 rounded" onClick={() => setSelected(tk)} title="点击标记为不认识">{tk}</span>
      }
      return <span key={i}>{tk}</span>
    })
  }

  return (
    <div>
      <h2 className="text-lg font-medium">阅读</h2>
      {pages.length === 0 && <p className="mt-2 text-sm text-slate-500">未找到导入文本，请在首页导入。</p>}
      {pages.length > 0 && (
        <div>
          <div className="mt-4">
            <div className="prose-custom max-w-none text-lg leading-relaxed">
              {renderParagraph(pages[pageIdx])}
            </div>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <div>
              <button disabled={pageIdx===0} onClick={() => setPageIdx(p=>Math.max(0,p-1))} className="px-3 py-1 border rounded mr-2">上一页</button>
              <button disabled={pageIdx===pages.length-1} onClick={() => setPageIdx(p=>Math.min(p+1,pages.length-1))} className="px-3 py-1 border rounded">下一页</button>
            </div>
            <div className="text-sm text-slate-500">{pageIdx+1}/{pages.length}</div>
          </div>
        </div>
      )}

      <WordModal word={selected} onClose={() => setSelected(null)} onSaved={() => { /* refresh if needed */ }} />
    </div>
  )
}
