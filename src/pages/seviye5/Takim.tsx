import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'

export default function Takim() {
  return (
    <ContentPage
      title="Takım Kullanımı"
      readingTime={8}
      prev={{ label: 'Güvenlik & İzinler', path: '/seviye/5/guvenlik' }}
    >
      <p>
        Claude Code'u solo kullanmak ile takım olarak kullanmak farklı disiplinler gerektirir.
        Paylaşılan CLAUDE.md'ler, standart iş akışları ve onboarding süreçleri
        takımın Claude Code'dan en yüksek verimi almasını sağlar.
      </p>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Katmanlı CLAUDE.md stratejisi</h2>
      <p>
        CLAUDE.md'leri hiyerarşik olarak organize et — genel kuralları üstte,
        modüle özgü detayları ilgili klasörlerde tut:
      </p>
      <CodeBlock lang="bash" code={`proje/
├── CLAUDE.md              # Proje geneli: mimari, kurallar, iş akışı
├── frontend/
│   └── CLAUDE.md          # Frontend'e özgü: component kuralları, stil rehberi
├── backend/
│   └── CLAUDE.md          # Backend'e özgü: API standartları, DB kuralları
└── infra/
    └── CLAUDE.md          # Altyapı: deploy prosedürleri, secret yönetimi`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Takım CLAUDE.md şablonu</h2>
      <CodeBlock lang="markdown" code={`# Proje Adı — Claude Code Rehberi

## Proje Bağlamı
- **Stack:** React 19, TypeScript, Node.js 20, PostgreSQL 16
- **Mimari:** Monorepo (frontend/ + backend/ + shared/)
- **Deploy:** Vercel (frontend), Railway (backend)

## Geliştirme Kuralları
- Test yaz: her yeni fonksiyon için en az 1 unit test
- TypeScript strict mode — \`any\` kullanma
- Commit mesajları: Conventional Commits formatı
- PR boyutu: max 400 satır diff

## Sık Kullanılan Komutlar
\`\`\`bash
npm run dev          # Geliştirme sunucusu
npm run test         # Testleri çalıştır
npm run lint:fix     # Lint hatalarını düzelt
npm run db:migrate   # Veritabanı migrasyonları
\`\`\`

## Kısıtlamalar
- \`main\` branch'e doğrudan push etme
- \`src/config/secrets.ts\` dosyasını asla değiştirme
- Production veritabanına bağlanmadan önce DBA onayı al

## Onboarding
1. \`.env.example\`'ı kopyala: \`cp .env.example .env\`
2. Docker Compose başlat: \`docker-compose up -d\`
3. Migrasyon çalıştır: \`npm run db:migrate\`
4. Test suite: \`npm test\``} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">settings.json paylaşımı</h2>
      <p>
        Takım genelinde uygulanmasını istediğin izinleri proje <code className="font-mono text-xs text-indigo-600 dark:text-gold-400">.claude/settings.json</code>'a
        koy ve Git'e ekle. Kişisel overrides için <code className="font-mono text-xs text-indigo-600 dark:text-gold-400">settings.local.json</code> kullan:
      </p>
      <CodeBlock lang="json" code={`// .claude/settings.json (git'e ekle)
{
  "allowedTools": [
    "Read", "Write", "Edit", "Glob", "Grep",
    "Bash(npm *)",
    "Bash(git *)",
    "Bash(docker-compose *)"
  ],
  "blockedTools": [
    "Bash(rm -rf *)",
    "Bash(curl * | bash *)"
  ],
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [{ "type": "command", "command": "npm run lint --silent" }]
      }
    ]
  }
}`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Etkili takım iş akışları</h2>
      <div className="space-y-4">
        {[
          {
            title: 'PR Review',
            desc: 'Her PR\'da Claude Code\'un code review yapmasını standart hale getir. Reviewer yükünü azaltır, tutarlı kalite sağlar.',
            cmd: 'git diff main...HEAD | claude --print "Bu PR\'ı incele, Türkçe yaz"',
          },
          {
            title: 'Onboarding Hızlandırma',
            desc: 'Yeni ekip üyeleri için CLAUDE.md\'ye "yeni geliştirici görevi" bölümü ekle.',
            cmd: 'claude "Yeni başladım, projeye nasıl katkı sağlarım?"',
          },
          {
            title: 'Standart Refactor',
            desc: 'Takım genelinde aynı refactor\'ı uygulamak gerektiğinde Claude Code\'u çalıştır.',
            cmd: 'claude "Tüm console.log\'ları logger.info\'ya dönüştür"',
          },
        ].map(item => (
          <div key={item.title} className="rounded-lg border border-gray-200 dark:border-border-muted bg-gray-50 dark:bg-surface-2 p-4">
            <p className="text-sm font-semibold text-gray-800 dark:text-ink-bright mb-1">{item.title}</p>
            <p className="text-sm text-gray-600 dark:text-ink-muted mb-2">{item.desc}</p>
            <code className="font-mono text-xs text-indigo-600 dark:text-gold-400 block">{item.cmd}</code>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Maliyet yönetimi</h2>
      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-3 uppercase tracking-widest">takım için maliyet ipuçları</p>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-ink-muted">
          <li>— CLAUDE.md'yi kısa ve öz tut: her token maliyete girer.</li>
          <li>— Context'i temiz tut: <code className="font-mono text-xs">/clear</code> ile gereksiz geçmişi sil.</li>
          <li>— Uzun dosyaları <code className="font-mono text-xs">Read</code> ile hedefli oku, tümünü yükleme.</li>
          <li>— CI'da <code className="font-mono text-xs">--max-turns</code> ile token harcamasını sınırla.</li>
          <li>— Anthropic Console'da takım kullanımını izle ve budget uyarıları kur.</li>
        </ul>
      </div>
    </ContentPage>
  )
}
