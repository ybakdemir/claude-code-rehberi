import { useTheme } from '../context/ThemeContext'
import { useLocation } from 'react-router-dom'
import { exportHtml } from '../utils/exportHtml'

const breadcrumbMap: Record<string, string[]> = {
  '/': ['Ana Sayfa'],
  '/cheatsheet': ['Cheatsheet'],
  '/seviye/0/api-nedir': ['Seviye 0', 'API nedir?'],
  '/seviye/0/terminal-git': ['Seviye 0', 'Terminal & Git'],
  '/seviye/0/context-prompt': ['Seviye 0', 'Context vs Prompt'],
  '/seviye/1/kurulum': ['Seviye 1', 'Kurulum'],
  '/seviye/1/claude-md': ['Seviye 1', 'CLAUDE.md'],
  '/seviye/1/temel-komutlar': ['Seviye 1', 'Temel Komutlar'],
  '/seviye/2/plan-mode': ['Seviye 2', 'Plan Mode'],
  '/seviye/2/prompt-muhendisligi': ['Seviye 2', 'Prompt Mühendisliği'],
  '/seviye/2/skills': ['Seviye 2', 'Skills'],
  '/seviye/3/mcp': ['Seviye 3', 'MCP'],
  '/seviye/3/sub-agents': ['Seviye 3', 'Sub-Agents'],
  '/seviye/4/hooks': ['Seviye 4', 'Hooks'],
  '/seviye/4/cicd': ['Seviye 4', 'CI/CD Entegrasyonu'],
  '/seviye/5/guvenlik': ['Seviye 5', 'Güvenlik & İzinler'],
  '/seviye/5/takim': ['Seviye 5', 'Takım Kullanımı'],
  '/para/ajansi': ['Deploy & Para Kazanma', 'AI Ajansı Modeli'],
  '/para/saas': ['Deploy & Para Kazanma', 'SaaS Modeli'],
  '/para/lansman': ['Deploy & Para Kazanma', 'Lansman Kontrol Listesi'],
  '/uygula/git-entegrasyonu': ['Uygulamaya Koy', 'Git Entegrasyonu'],
  '/uygula/canli-kontrol': ['Uygulamaya Koy', 'Canlıya Alma Kontrol Listesi'],
  '/uygula/deploy': ['Uygulamaya Koy', 'Deploy'],
  '/uygula/claudeignore': ['Uygulamaya Koy', '.claudeignore'],
  '/araclar/prompt-olusturucu': ['Araçlar', 'Prompt Oluşturucu'],
  '/araclar/claude-md-sablonlari': ['Araçlar', 'CLAUDE.md Şablonları'],
  '/araclar/notlar': ['Araçlar', 'Notlarım'],
  '/bonus': ['Bonus Bilgiler'],
}

interface TopbarProps {
  onMenuClick?: () => void
}

export default function Topbar({ onMenuClick }: TopbarProps) {
  const { theme, toggle } = useTheme()
  const { pathname } = useLocation()
  const crumbs = breadcrumbMap[pathname] ?? ['—']

  return (
    <header className="h-12 border-b border-gray-200 dark:border-border-subtle bg-white dark:bg-surface-1 flex items-center justify-between px-4 md:px-6 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        {/* Hamburger — sadece mobilde */}
        <button
          onClick={onMenuClick}
          aria-label="Menüyü aç"
          className="md:hidden w-8 h-8 rounded-md flex items-center justify-center text-gray-400 dark:text-ink-faint hover:bg-gray-100 dark:hover:bg-surface-3 shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-ink-faint font-mono truncate">
          {crumbs.map((crumb, i) => (
            <span key={crumb} className="flex items-center gap-2 shrink-0">
              {i > 0 && <span className="text-gray-300 dark:text-surface-4">/</span>}
              <span className={i === crumbs.length - 1 ? 'text-gray-900 dark:text-ink-bright font-medium truncate' : ''}>
                {crumb}
              </span>
            </span>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          onClick={exportHtml}
          aria-label="HTML olarak dışa aktar"
          title="Cheatsheet + Notları HTML olarak indir"
          className="w-8 h-8 rounded-md flex items-center justify-center text-gray-400 dark:text-ink-faint hover:bg-gray-100 dark:hover:bg-surface-3 hover:text-gray-700 dark:hover:text-ink-bright transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>

        <button
          onClick={toggle}
          aria-label="Tema değiştir"
          className="w-8 h-8 rounded-md flex items-center justify-center text-gray-400 dark:text-ink-faint hover:bg-gray-100 dark:hover:bg-surface-3 hover:text-gray-700 dark:hover:text-gold-300 transition-colors"
        >
          {theme === 'dark' ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
