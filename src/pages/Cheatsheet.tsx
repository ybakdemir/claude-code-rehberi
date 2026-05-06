import { useState } from 'react'
import CopyButton from '../components/CopyButton'

interface CheatItem {
  cmd: string
  desc: string
}

interface CheatSection {
  title: string
  items: CheatItem[]
}

const sections: CheatSection[] = [
  {
    title: 'Temel Komutlar',
    items: [
      { cmd: 'claude', desc: 'Interactive mod — sohbet başlat' },
      { cmd: 'claude "görev"', desc: 'Tek satır görev ver, çıktı al' },
      { cmd: 'claude -p "prompt"', desc: 'Pipe modunda çalıştır (stdin/stdout)' },
      { cmd: 'claude --continue', desc: 'Son konuşmayı devam ettir' },
      { cmd: 'claude --resume', desc: 'Geçmiş oturumu seç ve devam ettir' },
      { cmd: 'claude --model claude-opus-4-7', desc: 'Belirli model ile başlat' },
    ],
  },
  {
    title: 'Başlatma Bayrakları (Flags)',
    items: [
      { cmd: '--print / -p', desc: 'Çıktıyı stdout\'a yazdır, interaktif mod açılmaz' },
      { cmd: '--verbose', desc: 'Araç çağrılarını ve düşünceleri göster' },
      { cmd: '--output-format json', desc: 'Çıktıyı JSON formatında ver' },
      { cmd: '--max-turns N', desc: 'Ajan döngüsünü N turla sınırla' },
      { cmd: '--allowedTools "Bash,Read"', desc: 'Sadece belirtilen araçlara izin ver' },
      { cmd: '--disallowedTools "Bash"', desc: 'Belirtilen araçları devre dışı bırak' },
      { cmd: '--add-dir /path', desc: 'Ekstra dizin ekle (çok-repo çalışması)' },
    ],
  },
  {
    title: 'Slash Komutları (Oturum İçi)',
    items: [
      { cmd: '/help', desc: 'Tüm slash komutlarını listele' },
      { cmd: '/clear', desc: 'Konuşma geçmişini temizle' },
      { cmd: '/compact', desc: 'Bağlamı özetle, token kullanımını azalt' },
      { cmd: '/status', desc: 'Model, token kullanımı ve yapılandırmayı göster' },
      { cmd: '/model', desc: 'Oturum içinde model değiştir' },
      { cmd: '/config', desc: 'Ayarları görüntüle / düzenle' },
      { cmd: '/review', desc: 'Mevcut branch\'i code review yap' },
      { cmd: '/init', desc: 'CLAUDE.md oluştur veya güncelle' },
      { cmd: '/fast', desc: 'Hızlı modu aç/kapat (Opus 4.6)' },
    ],
  },
  {
    title: 'Plan Mode',
    items: [
      { cmd: '/plan', desc: 'Plan moduna gir — Claude yazmaz, sadece planlar' },
      { cmd: 'Shift + Tab', desc: 'Auto-accept modunu aç/kapat' },
      { cmd: 'Esc', desc: 'Mevcut işlemi iptal et' },
    ],
  },
  {
    title: 'Klavye Kısayolları',
    items: [
      { cmd: 'Ctrl + C', desc: 'Yanıtı iptal et / işlemi durdur' },
      { cmd: 'Ctrl + L', desc: 'Ekranı temizle (geçmişi korur)' },
      { cmd: 'Yukarı / Aşağı ok', desc: 'Komut geçmişinde gezin' },
      { cmd: 'Tab', desc: 'Otomatik tamamlama' },
      { cmd: 'Shift + Enter', desc: 'Çok satırlı girdi (yeni satır ekle)' },
    ],
  },
  {
    title: 'CLAUDE.md İpuçları',
    items: [
      { cmd: '# Proje Başlığı', desc: 'Proje amacını ilk satırda tanımla' },
      { cmd: '## Çalışma Kuralları', desc: 'Claude\'un davranışını yönlendiren kurallar' },
      { cmd: '## Yasak Komutlar', desc: 'Hiçbir zaman çalıştırılmaması gereken komutlar' },
      { cmd: '@path/to/file.md', desc: 'Başka bir dosyayı CLAUDE.md\'ye dahil et' },
      { cmd: '## Sık Kullanılan Komutlar', desc: 'Build, test, lint komutlarını yaz' },
    ],
  },
  {
    title: 'Maliyet & Token Optimizasyonu',
    items: [
      { cmd: '/compact', desc: '40-50 mesajdan sonra çalıştır — context özetlenir, maliyet düşer' },
      { cmd: '/status', desc: 'Anlık token kullanımını gör — context dolmadan önce aksiyon al' },
      { cmd: '.claudeignore', desc: 'node_modules, dist, build — gereksiz dosyaları context dışında tut' },
      { cmd: '--model claude-haiku-4-5-20251001', desc: 'Basit görevler için Haiku — Opus\'tan 20x ucuz' },
      { cmd: 'CLAUDE.md', desc: '"Yörüngeyi sabitle" — her oturumda aynı bağlamı tekrar açıklamak zorunda kalma' },
      { cmd: 'Girdi + çıktı = maliyet', desc: 'Hem promptun hem yanıtın token\'ı sayılır — kısa ve net yaz' },
    ],
  },
  {
    title: 'Git & Versiyon Kontrolü',
    items: [
      { cmd: 'git checkout -b feat/xx', desc: 'Her Claude görevi için ayrı feature branch aç' },
      { cmd: '> commit mesajı yaz', desc: 'Claude\'a conventional commit formatında mesaj yazdır' },
      { cmd: 'git add -p', desc: 'Her değişikliği tek tek incele — kör commit etme' },
      { cmd: 'git diff HEAD', desc: 'Claude çalışırken anlık değişiklikleri izle' },
      { cmd: 'git stash', desc: 'Hatalı gidişte değişiklikleri geçici sakla' },
      { cmd: 'git worktree add', desc: 'Paralel agent oturumları için izole çalışma alanı' },
    ],
  },
  {
    title: 'MCP (Model Context Protocol)',
    items: [
      { cmd: 'claude mcp add <isim> <komut>', desc: 'Proje düzeyinde MCP sunucusu ekle' },
      { cmd: 'claude mcp add -s user <isim> <komut>', desc: 'Kullanıcı düzeyinde ekle' },
      { cmd: 'claude mcp list', desc: 'Kayıtlı MCP sunucularını listele' },
      { cmd: 'claude mcp remove <isim>', desc: 'MCP sunucusunu kaldır' },
      { cmd: '/mcp', desc: 'Oturum içinde MCP durumunu kontrol et' },
    ],
  },
]

export default function Cheatsheet() {
  const [query, setQuery] = useState('')

  const filtered = query.trim()
    ? sections
        .map(s => ({
          ...s,
          items: s.items.filter(
            item =>
              item.cmd.toLowerCase().includes(query.toLowerCase()) ||
              item.desc.toLowerCase().includes(query.toLowerCase()),
          ),
        }))
        .filter(s => s.items.length > 0)
    : sections

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Başlık */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Cheatsheet</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Claude Code komutları, bayraklar ve kısayollar — tek sayfada.
        </p>
      </div>

      {/* Arama */}
      <input
        type="search"
        placeholder="Komut veya açıklama ara..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      {/* Bölümler */}
      {filtered.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-gray-500">Sonuç bulunamadı.</p>
      ) : (
        filtered.map(section => (
          <section key={section.title}>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500 mb-3">
              {section.title}
            </h2>
            <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden divide-y divide-gray-100 dark:divide-gray-800">
              {section.items.map(item => (
                <div
                  key={item.cmd}
                  className="flex items-center gap-4 px-4 py-3 bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors"
                >
                  <code className="shrink-0 text-sm font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded">
                    {item.cmd}
                  </code>
                  <span className="flex-1 text-sm text-gray-600 dark:text-gray-400">
                    {item.desc}
                  </span>
                  <CopyButton text={item.cmd} />
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  )
}
