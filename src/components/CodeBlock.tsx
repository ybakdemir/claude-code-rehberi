import { useState } from 'react'

interface Props {
  code: string
  lang?: string
}

export default function CodeBlock({ code, lang = 'bash' }: Props) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="relative group rounded-lg overflow-hidden border border-gray-200 dark:border-border-muted my-4">
      {/* Başlık çubuğu */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-surface-2 border-b border-gray-200 dark:border-border-muted">
        <span className="text-xs text-gray-400 dark:text-ink-faint font-mono">{lang}</span>
        <button
          onClick={handleCopy}
          className="text-xs font-mono text-gray-400 dark:text-ink-faint hover:text-gray-700 dark:hover:text-gold-300 transition-colors"
        >
          {copied ? '✓ kopyalandı' : 'kopyala'}
        </button>
      </div>
      {/* Kod */}
      <pre className="overflow-x-auto p-4 bg-gray-50 dark:bg-surface-0 text-sm leading-relaxed">
        <code className="font-mono text-gray-800 dark:text-ink-bright whitespace-pre">{code}</code>
      </pre>
    </div>
  )
}
