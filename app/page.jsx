import dynamic from 'next/dynamic'
import OCRUploader from '../components/OCRUploader'

export default function Home() {
  return (
    <div className="space-y-6">
      <section className="p-4 border rounded">
        <h2 className="text-lg font-medium">导入文章 / 截图 OCR</h2>
        <p className="text-sm text-slate-500">上传图片或粘贴文本，多篇文章支持批量导入。</p>
        <OCRUploader />
      </section>

      <section className="p-4 border rounded">
        <h2 className="text-lg font-medium">快速指南</h2>
        <ul className="list-disc pl-5 text-sm">
          <li>上传英语阅读截图，前端使用 Tesseract.js OCR 提取文本。</li>
          <li>进入阅读页，点击不认识的单词以加入单词本并查看释义与例句。</li>
        </ul>
      </section>
    </div>
  )
}
