"use client"
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const v = localStorage.getItem('theme')
    if (v === 'dark' || (!v && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark')
      setDark(true)
    }
  }, [])

  function toggle() {
    const next = !dark
    setDark(next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark', next)
  }

  return (
    <button onClick={toggle} className="px-3 py-1 border rounded flex items-center gap-2">
      <span>{dark ? '🌙' : '☀️'}</span>
      <span className="text-sm">{dark ? '深色' : '浅色'}</span>
    </button>
  )
}
