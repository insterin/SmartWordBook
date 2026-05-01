"use client"
import { useState } from 'react'
import Tesseract from 'tesseract.js'

export default function OCRUploader({ onImport }) {
  const [loading, setLoading] = useState(false)
  const [text, setText] = useState('')
  const [progress, setProgress] = useState(0)
  const [previews, setPreviews] = useState([])

  async function handleFiles(e) {
    const files = Array.from(e.target.files)
    setLoading(true)
    setProgress(0)
    let combined = ''
    const thumbs = []
    for (const f of files) {
      thumbs.push(URL.createObjectURL(f))
      const { data: { text: t } } = await Tesseract.recognize(f, 'eng', {
        logger: m => {
          if (m.status === 'recognizing text' && m.progress) setProgress(prev => Math.max(prev, m.progress))
        }
      })
      combined += '\n\n' + t
    }
    setPreviews(thumbs)
    setText(prev => prev + '\n\n' + combined)
    setLoading(false)
    setProgress(0)
  }

  function handlePaste(e) {
    const pasted = e.target.value
    setText(pasted)
  }

  function goReading() {
    sessionStorage.setItem('importedText', text)
    window.location.href = '/reading'
  }

  return (
    <div className="mt-4 space-y-3 card">
      <label className="block border-dashed border-2 border-slate-200 dark:border-slate-700 rounded p-4 cursor-pointer hover:border-slate-300">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">上传图片进行 OCR</div>
            <div className="text-sm text-slate-500">支持批量上传，前端处理，不上传到服务器</div>
          </div>
          <input type="file" accept="image/*" multiple onChange={handleFiles} className="hidden" />
        </div>
      </label>

      {previews.length > 0 && (
        <div className="flex gap-2 overflow-auto">
          {previews.map((p,i)=> <img key={i} src={p} className="h-24 rounded shadow-sm" />)}
        </div>
      )}

      {loading && (
        <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded overflow-hidden">
          <div style={{ width: `${Math.round(progress*100)}%` }} className="h-2 bg-sky-500"></div>
        </div>
      )}

      <textarea className="w-full h-48 p-3 border rounded" placeholder="或粘贴文本" value={text} onChange={handlePaste}></textarea>

      <div className="flex gap-2">
        <button className="px-4 py-2 bg-sky-600 text-white rounded" onClick={goReading} disabled={!text}>开始阅读</button>
        <button className="px-4 py-2 border rounded" onClick={()=>{ setText(''); setPreviews([]) }}>清空</button>
      </div>
    </div>
  )
}
