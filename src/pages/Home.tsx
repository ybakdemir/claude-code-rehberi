import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const quotes = [
  { text: "Bir araç seni ne kadar hızlandırır? Claude Code ile solo founder'ın çıktısı küçük bir ekiple yarışır.", kaynak: 'Anthropic' },
  { text: 'Kod yazmak artık darboğaz değil. Doğru soruyu sormak, doğru context vermek — asıl iş bu.', kaynak: 'Claude Code Kullanıcısı' },
  { text: 'Plan Mode olmadan büyük değişiklik yapmak, haritasız bir şehirde inşaat yapmak gibidir.', kaynak: 'Claude Code Rehberi' },
  { text: 'CLAUDE.md bir kez yazarsın, her oturumda saatler kazanırsın. En ucuz otomasyon budur.', kaynak: 'Claude Code Rehberi' },
  { text: 'En iyi prompt, Claude\'un tahmin yürütmesine gerek bırakmayandır.', kaynak: 'Prompt Mühendisliği' },
  { text: 'git add -p ile seçerek commit etmeyen, Claude\'a kör güven veriyor demektir.', kaynak: 'Claude Code Rehberi' },
]

const modules = [
  {
    level: '0',
    title: 'Temel Kavramlar',
    description: 'AI ajanlar, terminal, Git ve context penceresi hakkında sıfırdan bilgi edin.',
    icon: '◎',
    firstPath: '/seviye/0/api-nedir',
  },
  {
    level: '1',
    title: 'İlk Kurulum',
    description: 'Claude Code\'u kur, CLAUDE.md yaz ve ilk komutlarını çalıştır.',
    icon: '⬡',
    firstPath: '/seviye/1/kurulum',
  },
  {
    level: '2',
    title: 'Etkin Kullanım',
    description: 'Plan Mode, prompt mühendisliği ve Skills ile verimliliğini katla.',
    icon: '⚡',
    firstPath: '/seviye/2/plan-mode',
  },
  {
    level: '3',
    title: 'İleri Düzey',
    description: 'MCP sunucuları ve Sub-Agent mimarileriyle profesyonel iş akışları kur.',
    icon: '◈',
    firstPath: '/seviye/3/mcp',
  },
  {
    level: '4',
    title: 'Otomasyon',
    description: 'Hooks ile olayları dinle, CI/CD pipeline\'larına Claude Code\'u entegre et.',
    icon: '⟳',
    firstPath: '/seviye/4/hooks',
  },
  {
    level: '5',
    title: 'Üretim',
    description: 'Güvenlik izinleri ve takım iş akışlarıyla Claude Code\'u production\'a taşı.',
    icon: '◆',
    firstPath: '/seviye/5/guvenlik',
  },
]

export default function Home() {
  const [quoteIndex, setQuoteIndex] = useState(() => Math.floor(Math.random() * quotes.length))

  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex(i => (i + 1) % quotes.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  const quote = quotes[quoteIndex]

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      {/* Hero */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono px-2 py-0.5 rounded border border-gold-400/40 dark:border-gold-400/40 border-indigo-300 text-gold-500 dark:text-gold-400 text-indigo-600 bg-gold-50 dark:bg-gold-900/10">
            v1.0
          </span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-ink-bright tracking-tight">
          Claude Code Rehberi
        </h1>
        <p className="text-lg text-gray-500 dark:text-ink-muted leading-relaxed max-w-xl">
          Sıfırdan profesyonel seviyeye, adım adım interaktif bir öğrenme yolculuğu.
          Her modülü tamamladıkça ilerleme çubuğun güncellenecek.
        </p>
      </div>

      {/* Modül Kartları */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {modules.map(mod => (
          <Link
            key={mod.level}
            to={mod.firstPath}
            className="group rounded-xl border border-gray-200 dark:border-border-muted bg-white dark:bg-surface-1 p-5 flex flex-col gap-4 transition-all hover:border-gray-300 dark:hover:border-gold-400/40 hover:shadow-sm dark:hover:shadow-gold-400/5 dark:hover:shadow-lg"
          >
            <div className="flex items-start justify-between">
              <span className="text-2xl text-gray-300 dark:text-gold-400/60 font-mono select-none">
                {mod.icon}
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded border border-gray-200 dark:border-border-muted text-gray-400 dark:text-ink-faint">
                {mod.level}
              </span>
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900 dark:text-ink-bright mb-1.5">
                {mod.title}
              </h2>
              <p className="text-sm text-gray-500 dark:text-ink-faint leading-relaxed">
                {mod.description}
              </p>
            </div>
            <span className="text-xs font-mono mt-auto text-gray-400 dark:text-ink-faint group-hover:text-indigo-600 dark:group-hover:text-gold-400 transition-colors">
              başla →
            </span>
          </Link>
        ))}
      </div>

      {/* Motivasyon Sözü */}
      <div
        key={quoteIndex}
        className="rounded-xl border border-gray-100 dark:border-border-subtle bg-gray-50 dark:bg-surface-1 p-6 space-y-3 transition-all duration-500"
      >
        <p className="text-base text-gray-700 dark:text-ink-muted leading-relaxed italic">
          "{quote.text}"
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-gray-400 dark:text-ink-faint">— {quote.kaynak}</span>
          <div className="flex gap-1">
            {quotes.map((_, i) => (
              <button
                key={i}
                onClick={() => setQuoteIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${
                  i === quoteIndex ? 'bg-indigo-500 dark:bg-gold-400' : 'bg-gray-300 dark:bg-surface-3'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Callout */}
      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-indigo-200 bg-gold-50/50 dark:bg-gold-900/5 bg-indigo-50 p-6">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-indigo-700 mb-2 uppercase tracking-widest">
          neden claude code?
        </p>
        <p className="text-sm text-gray-600 dark:text-ink-muted leading-relaxed">
          Claude Code, terminalde çalışan bir AI ajanıdır — editörünü değiştirmez, iş akışına
          entegre olur. Doğru kullanıldığında saatlerce süren refactor işlemlerini dakikalara
          indirir, test yazar, hata ayıklar ve kod tabanını anlamana yardım eder.
        </p>
      </div>
    </div>
  )
}
