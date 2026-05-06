import { NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useProgress } from '../context/ProgressContext'

interface NavItem {
  label: string
  path: string
}

interface NavSection {
  title: string
  items: NavItem[]
}

interface SidebarProps {
  open?: boolean
  onClose?: () => void
}

const sections: NavSection[] = [
  {
    title: 'Başlangıç',
    items: [
      { label: 'Ana Sayfa', path: '/' },
      { label: 'Cheatsheet', path: '/cheatsheet' },
    ],
  },
  {
    title: 'Seviye 0 — Temel',
    items: [
      { label: 'API nedir?', path: '/seviye/0/api-nedir' },
      { label: 'Terminal & Git', path: '/seviye/0/terminal-git' },
      { label: 'Context vs Prompt', path: '/seviye/0/context-prompt' },
    ],
  },
  {
    title: 'Seviye 1 — Kurulum',
    items: [
      { label: 'Kurulum', path: '/seviye/1/kurulum' },
      { label: 'CLAUDE.md', path: '/seviye/1/claude-md' },
      { label: 'Temel Komutlar', path: '/seviye/1/temel-komutlar' },
    ],
  },
  {
    title: 'Seviye 2 — Etkin Kullanım',
    items: [
      { label: 'Plan Mode', path: '/seviye/2/plan-mode' },
      { label: 'Prompt Mühendisliği', path: '/seviye/2/prompt-muhendisligi' },
      { label: 'Skills', path: '/seviye/2/skills' },
    ],
  },
  {
    title: 'Seviye 3 — İleri Düzey',
    items: [
      { label: 'MCP', path: '/seviye/3/mcp' },
      { label: 'Sub-Agents', path: '/seviye/3/sub-agents' },
    ],
  },
  {
    title: 'Seviye 4 — Otomasyon',
    items: [
      { label: 'Hooks', path: '/seviye/4/hooks' },
      { label: 'CI/CD Entegrasyonu', path: '/seviye/4/cicd' },
    ],
  },
  {
    title: 'Seviye 5 — Üretim',
    items: [
      { label: 'Güvenlik & İzinler', path: '/seviye/5/guvenlik' },
      { label: 'Takım Kullanımı', path: '/seviye/5/takim' },
    ],
  },
  {
    title: 'Deploy & Para Kazanma',
    items: [
      { label: 'AI Ajansı Modeli', path: '/para/ajansi' },
      { label: 'SaaS Modeli', path: '/para/saas' },
      { label: 'Lansman Kontrol Listesi', path: '/para/lansman' },
    ],
  },
  {
    title: 'Uygulamaya Koy',
    items: [
      { label: 'Git Entegrasyonu', path: '/uygula/git-entegrasyonu' },
      { label: 'Canlıya Alma Kontrol Listesi', path: '/uygula/canli-kontrol' },
      { label: 'Deploy', path: '/uygula/deploy' },
      { label: '.claudeignore', path: '/uygula/claudeignore' },
    ],
  },
  {
    title: 'Araçlar',
    items: [
      { label: 'Prompt Oluşturucu', path: '/araclar/prompt-olusturucu' },
      { label: 'CLAUDE.md Şablonları', path: '/araclar/claude-md-sablonlari' },
      { label: 'Notlarım', path: '/araclar/notlar' },
    ],
  },
]

const totalPages = sections.flatMap(s => s.items).length

export default function Sidebar({ open = false, onClose }: SidebarProps) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { visited } = useProgress()
  const progress = Math.round((visited.length / totalPages) * 100)

  const filtered = query.trim()
    ? sections
        .map(s => ({ ...s, items: s.items.filter(i => i.label.toLowerCase().includes(query.toLowerCase())) }))
        .filter(s => s.items.length > 0)
    : sections

  const handleNav = () => { onClose?.() }

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-30 w-60 flex flex-col h-full
      border-r border-border-subtle dark:border-border-subtle border-gray-200
      bg-white dark:bg-surface-1
      transition-transform duration-200
      ${open ? 'translate-x-0' : '-translate-x-full'}
      md:relative md:translate-x-0 md:z-auto md:shrink-0
    `}>
      {/* Logo */}
      <div className="px-5 py-5 border-b border-border-subtle dark:border-border-subtle border-gray-200">
        <button onClick={() => navigate('/')} className="text-left w-full">
          <span className="font-mono text-base font-bold text-gray-900 dark:text-ink-bright leading-tight block tracking-tight">
            Claude Code
          </span>
          <span className="font-mono text-base font-bold text-indigo-600 dark:text-gold-400 leading-tight block tracking-tight">
            Rehberi
          </span>
        </button>
      </div>

      {/* Arama */}
      <div className="px-4 py-3 border-b border-border-subtle dark:border-border-subtle border-gray-200">
        <input
          type="search"
          placeholder="Ara..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full rounded-md border border-gray-200 dark:border-border-muted bg-gray-50 dark:bg-surface-2 px-3 py-1.5 text-sm text-gray-700 dark:text-ink-muted placeholder-gray-400 dark:placeholder-ink-faint focus:outline-none focus:ring-1 focus:ring-gold-400 dark:focus:ring-gold-400 focus:ring-indigo-500"
        />
      </div>

      {/* Navigasyon */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
        {filtered.map(section => (
          <div key={section.title}>
            <p className="px-2 mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-ink-faint">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map(item => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={handleNav}
                    className={({ isActive }) =>
                      `block px-3 py-1.5 rounded-md text-sm transition-colors ${
                        isActive
                          ? 'bg-gold-900/30 dark:bg-gold-900/30 text-gold-700 dark:text-gold-300 font-medium border-l-2 border-gold-400 dark:border-gold-400 bg-indigo-50 border-indigo-500 text-indigo-700'
                          : 'text-gray-600 dark:text-ink-muted hover:bg-gray-100 dark:hover:bg-surface-3 hover:text-gray-900 dark:hover:text-ink-bright'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* İlerleme */}
      <div className="px-5 py-4 border-t border-border-subtle dark:border-border-subtle border-gray-200">
        <div className="flex justify-between text-xs text-gray-500 dark:text-ink-faint mb-1.5">
          <span>İlerleme</span>
          <span className="dark:text-gold-400 text-indigo-600 font-semibold">{progress}%</span>
        </div>
        <div className="h-1 bg-gray-200 dark:bg-surface-3 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 dark:bg-gold-400 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </aside>
  )
}
