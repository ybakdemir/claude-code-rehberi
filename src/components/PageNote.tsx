import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function PageNote() {
  const { pathname } = useLocation()
  const key = `page-note:${pathname}`
  const [text, setText] = useState(() => localStorage.getItem(key) ?? '')
  const [saved, setSaved] = useState(false)

  useEffect(() => { setText(localStorage.getItem(key) ?? '') }, [key])

  const save = () => {
    localStorage.setItem(key, text)
    setSaved(true)
    setTimeout(() => setSaved(false), 1500)
  }

  return (
    <div className="mt-10 space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Bu Sayfaya Notum
        </label>
        <button
          onClick={save}
          className="text-xs px-3 py-1 rounded-md border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 transition-colors"
        >
          {saved ? '✓ Kaydedildi' : 'Kaydet'}
        </button>
      </div>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Bu sayfa hakkında notlarını buraya yaz…"
        rows={3}
        className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2.5 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
      />
    </div>
  )
}
