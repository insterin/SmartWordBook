import './globals.css'
import ThemeToggle from '../components/ThemeToggle'

export const metadata = {
  title: 'SmartWordBook',
  description: 'AI-assisted English wordbook with OCR and MiMo integration'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
          <header className="p-4 border-b dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur">
            <div className="max-w-5xl mx-auto flex justify-between items-center">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">SmartWordBook</h1>
                <nav className="space-x-4 text-sm text-slate-600 dark:text-slate-300">
                  <a href="/" className="hover:underline">首页</a>
                  <a href="/reading" className="hover:underline">阅读</a>
                  <a href="/wordbook" className="hover:underline">单词本</a>
                  <a href="/review" className="hover:underline">复习</a>
                </nav>
              </div>
              <ThemeToggle />
            </div>
          </header>
          <main className="max-w-5xl mx-auto p-6">{children}</main>
        </div>
      </body>
    </html>
  )
}
