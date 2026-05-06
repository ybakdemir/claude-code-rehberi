import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext'

interface NavEntry {
  label: string
  path: string
}

interface Props {
  title: string
  readingTime?: number
  prev?: NavEntry
  next?: NavEntry
  children: React.ReactNode
}

export default function ContentPage({ title, readingTime, prev, next, children }: Props) {
  const { pathname } = useLocation()
  const { markDone, isDone } = useProgress()
  const done = isDone(pathname)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <article className="max-w-2xl mx-auto space-y-8">
      {/* Başlık */}
      <header className="space-y-3 pb-6 border-b border-gray-200 dark:border-border-subtle">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-ink-bright tracking-tight">{title}</h1>
        <div className="flex items-center gap-4">
          {readingTime && (
            <span className="text-sm text-gray-400 dark:text-ink-faint font-mono">
              ~{readingTime} dk
            </span>
          )}
          <button
            onClick={() => markDone(pathname)}
            className={`text-xs px-3 py-1 rounded-full border font-mono transition-colors ${
              done
                ? 'border-gold-400 dark:border-gold-400 text-gold-600 dark:text-gold-300 bg-gold-50 dark:bg-gold-900/20 border-emerald-400 text-emerald-600 bg-emerald-50'
                : 'border-gray-200 dark:border-border-muted text-gray-400 dark:text-ink-faint hover:border-gold-400 dark:hover:border-gold-400 hover:text-gold-600 dark:hover:text-gold-300 hover:border-emerald-400 hover:text-emerald-600'
            }`}
          >
            {done ? '✓ tamamlandı' : 'tamamlandı olarak işaretle'}
          </button>
        </div>
      </header>

      {/* İçerik */}
      <div className="space-y-6 text-gray-700 dark:text-ink-muted leading-relaxed text-[15px]">
        {children}
      </div>

      {/* Önceki / Sonraki navigasyon */}
      {(prev || next) && (
        <nav className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-border-subtle">
          {prev ? (
            <Link to={prev.path} className="flex flex-col gap-0.5 group">
              <span className="text-xs font-mono text-gray-400 dark:text-ink-faint group-hover:text-gold-500 dark:group-hover:text-gold-400 transition-colors">← önceki</span>
              <span className="text-sm font-medium text-gray-700 dark:text-ink-muted group-hover:text-gold-700 dark:group-hover:text-gold-300 transition-colors">
                {prev.label}
              </span>
            </Link>
          ) : <div />}
          {next ? (
            <Link to={next.path} className="flex flex-col gap-0.5 items-end group">
              <span className="text-xs font-mono text-gray-400 dark:text-ink-faint group-hover:text-gold-500 dark:group-hover:text-gold-400 transition-colors">sonraki →</span>
              <span className="text-sm font-medium text-gray-700 dark:text-ink-muted group-hover:text-gold-700 dark:group-hover:text-gold-300 transition-colors">
                {next.label}
              </span>
            </Link>
          ) : <div />}
        </nav>
      )}
    </article>
  )
}
