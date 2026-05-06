import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'

interface NavItem { label: string; path: string }
interface Tab {
  id: string
  label: string
  icon: React.ReactNode
  sections: { title: string; items: NavItem[] }[]
}

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7m-9 9V9m0 12H5a2 2 0 01-2-2v-6m18 0v6a2 2 0 01-2 2h-4m-6 0h6" />
  </svg>
)
const LevelsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
)
const ApplyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
)
const MoneyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
)
const ToolsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const tabs: Tab[] = [
  {
    id: 'baslangic',
    label: 'Başlangıç',
    icon: <HomeIcon />,
    sections: [
      {
        title: 'Başlangıç',
        items: [
          { label: 'Ana Sayfa', path: '/' },
          { label: 'Cheatsheet', path: '/cheatsheet' },
        ],
      },
    ],
  },
  {
    id: 'seviyeler',
    label: 'Seviyeler',
    icon: <LevelsIcon />,
    sections: [
      { title: 'Seviye 0 — Temel', items: [
        { label: 'API nedir?', path: '/seviye/0/api-nedir' },
        { label: 'Terminal & Git', path: '/seviye/0/terminal-git' },
        { label: 'Context vs Prompt', path: '/seviye/0/context-prompt' },
      ]},
      { title: 'Seviye 1 — Kurulum', items: [
        { label: 'Kurulum', path: '/seviye/1/kurulum' },
        { label: 'CLAUDE.md', path: '/seviye/1/claude-md' },
        { label: 'Temel Komutlar', path: '/seviye/1/temel-komutlar' },
      ]},
      { title: 'Seviye 2 — Etkin Kullanım', items: [
        { label: 'Plan Mode', path: '/seviye/2/plan-mode' },
        { label: 'Prompt Mühendisliği', path: '/seviye/2/prompt-muhendisligi' },
        { label: 'Skills', path: '/seviye/2/skills' },
      ]},
      { title: 'Seviye 3 — İleri Düzey', items: [
        { label: 'MCP', path: '/seviye/3/mcp' },
        { label: 'Sub-Agents', path: '/seviye/3/sub-agents' },
      ]},
      { title: 'Seviye 4 — Otomasyon', items: [
        { label: 'Hooks', path: '/seviye/4/hooks' },
        { label: 'CI/CD Entegrasyonu', path: '/seviye/4/cicd' },
      ]},
      { title: 'Seviye 5 — Üretim', items: [
        { label: 'Güvenlik & İzinler', path: '/seviye/5/guvenlik' },
        { label: 'Takım Kullanımı', path: '/seviye/5/takim' },
      ]},
    ],
  },
  {
    id: 'uygula',
    label: 'Uygula',
    icon: <ApplyIcon />,
    sections: [
      { title: 'Uygulamaya Koy', items: [
        { label: 'Git Entegrasyonu', path: '/uygula/git-entegrasyonu' },
        { label: 'Canlıya Alma', path: '/uygula/canli-kontrol' },
        { label: 'Deploy', path: '/uygula/deploy' },
        { label: '.claudeignore', path: '/uygula/claudeignore' },
      ]},
    ],
  },
  {
    id: 'para',
    label: 'Para',
    icon: <MoneyIcon />,
    sections: [
      { title: 'Deploy & Para Kazanma', items: [
        { label: 'AI Ajansı', path: '/para/ajansi' },
        { label: 'SaaS Modeli', path: '/para/saas' },
        { label: 'Lansman', path: '/para/lansman' },
      ]},
    ],
  },
  {
    id: 'araclar',
    label: 'Araçlar',
    icon: <ToolsIcon />,
    sections: [
      { title: 'Araçlar', items: [
        { label: 'Prompt Oluşturucu', path: '/araclar/prompt-olusturucu' },
        { label: 'CLAUDE.md Şablonları', path: '/araclar/claude-md-sablonlari' },
        { label: 'Notlarım', path: '/araclar/notlar' },
        { label: 'Bonus Bilgiler', path: '/bonus' },
      ]},
    ],
  },
]

function isTabActive(tab: Tab, pathname: string) {
  return tab.sections.some(s => s.items.some(i => i.path === pathname))
}

export default function BottomNav() {
  const { pathname } = useLocation()
  const [openTab, setOpenTab] = useState<string | null>(null)
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({})

  const toggleTab = (id: string) => {
    setOpenTab(prev => (prev === id ? null : id))
  }

  const toggleSection = (title: string) => {
    setCollapsedSections(prev => ({ ...prev, [title]: !prev[title] }))
  }

  const handleLink = () => setOpenTab(null)

  return (
    <>
      {/* Sheet */}
      {openTab && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 z-30 bg-black/40 md:hidden"
            onClick={() => setOpenTab(null)}
          />
          {/* Sheet içeriği */}
          <div className="fixed bottom-16 left-0 right-0 z-40 md:hidden bg-white dark:bg-surface-1 rounded-t-2xl border-t border-gray-200 dark:border-border-subtle shadow-xl max-h-[60vh] overflow-y-auto">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-border-subtle flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-900 dark:text-ink-bright">
                {tabs.find(t => t.id === openTab)?.label}
              </span>
              <button
                onClick={() => setOpenTab(null)}
                className="w-6 h-6 rounded-full bg-gray-100 dark:bg-surface-3 flex items-center justify-center text-gray-400 dark:text-ink-faint"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-3 py-3 space-y-1">
              {tabs.find(t => t.id === openTab)?.sections.map(section => {
                const isOpen = !collapsedSections[section.title]
                return (
                  <div key={section.title}>
                    {/* Bölüm başlığı — sadece birden fazla bölüm varsa */}
                    {(tabs.find(t => t.id === openTab)?.sections.length ?? 0) > 1 && (
                      <button
                        onClick={() => toggleSection(section.title)}
                        className="w-full flex items-center justify-between px-2 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-surface-2 transition-colors group"
                      >
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-ink-faint group-hover:text-gray-600 dark:group-hover:text-ink-muted">
                          {section.title}
                        </span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={`w-3 h-3 text-gray-300 dark:text-ink-faint transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                          fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}

                    {isOpen && (
                      <ul className="space-y-0.5 mb-2">
                        {section.items.map(item => (
                          <li key={item.path}>
                            <NavLink
                              to={item.path}
                              end={item.path === '/'}
                              onClick={handleLink}
                              className={({ isActive }) =>
                                `block px-3 py-2 rounded-md text-sm transition-colors ${
                                  isActive
                                    ? 'bg-indigo-50 dark:bg-gold-900/30 text-indigo-700 dark:text-gold-300 font-medium border-l-2 border-indigo-500 dark:border-gold-400'
                                    : 'text-gray-600 dark:text-ink-muted hover:bg-gray-100 dark:hover:bg-surface-3'
                                }`
                              }
                            >
                              {item.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </>
      )}

      {/* Alt bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white dark:bg-surface-1 border-t border-gray-200 dark:border-border-subtle flex">
        {tabs.map(tab => {
          const active = isTabActive(tab, pathname)
          const sheetOpen = openTab === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => toggleTab(tab.id)}
              className={`flex-1 flex flex-col items-center justify-center py-2 gap-0.5 transition-colors ${
                active || sheetOpen
                  ? 'text-indigo-600 dark:text-gold-400'
                  : 'text-gray-400 dark:text-ink-faint'
              }`}
            >
              {tab.icon}
              <span className="text-[10px] font-medium leading-tight">{tab.label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
