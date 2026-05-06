import { useState } from 'react'
import CopyButton from '../../components/CopyButton'

interface Template {
  id: string
  title: string
  description: string
  tags: string[]
  content: string
}

const templates: Template[] = [
  {
    id: 'web-api',
    title: 'Web API (Node.js)',
    description: 'Express veya Fastify tabanlı REST API projeleri için.',
    tags: ['Node.js', 'REST', 'TypeScript'],
    content: `# [Proje Adı] API

[Projenin ne yaptığını 1-2 cümleyle açıkla.]

## Teknik Stack
- Runtime: Node.js 20
- Framework: Express / Fastify
- Dil: TypeScript (strict)
- ORM: Prisma
- Veritabanı: PostgreSQL
- Test: Vitest + Supertest
- Auth: JWT

## Sık Kullanılan Komutlar
\`\`\`bash
npm run dev          # Geliştirme sunucusu (hot reload)
npm test             # Testleri çalıştır
npm run test:watch   # Watch modda test
npm run build        # Production build
npm run db:migrate   # Migration uygula
npm run db:studio    # Prisma Studio aç
\`\`\`

## Proje Yapısı
\`\`\`
src/
  routes/       # Route tanımları
  controllers/  # İş mantığı
  services/     # Servis katmanı
  middleware/   # Express middleware
  models/       # Prisma modelleri
  utils/        # Yardımcı fonksiyonlar
  types/        # TypeScript tip tanımları
\`\`\`

## Çalışma Kuralları
- Her yeni endpoint için controller + service + test yaz
- any tipi yasak, strict TypeScript kullan
- Console.log yerine logger kullan (src/utils/logger.ts)
- Error handling middleware'i kullan, her yerde try/catch yazma
- Tüm route'lar için Zod validasyonu ekle

## Güvenlik Kısıtlamaları
- .env dosyasını asla değiştirme, .env.example kullan
- SQL injection için Prisma parametreli sorgu kullan, ham SQL yazma
- Production DB'ye direkt bağlanma

## Ortam Değişkenleri
\`\`\`
DATABASE_URL=
JWT_SECRET=
PORT=3000
NODE_ENV=development
\`\`\`

## API Kuralları
- RESTful endpoint isimlendirme: /api/v1/[kaynak]
- Başarı: { data: ..., message: "..." }
- Hata: { error: "...", code: "ERROR_CODE" }
- Tarihler ISO 8601 formatında
`,
  },
  {
    id: 'frontend',
    title: 'Frontend (React)',
    description: 'React + TypeScript + Tailwind projeleri için.',
    tags: ['React', 'Tailwind', 'Vite'],
    content: `# [Proje Adı]

[Uygulamanın amacını kısaca açıkla.]

## Teknik Stack
- Framework: React 18
- Build: Vite
- Dil: TypeScript (strict)
- Stil: Tailwind CSS v4
- Routing: react-router-dom v7
- State: Zustand / React Context
- Test: Vitest + Testing Library

## Sık Kullanılan Komutlar
\`\`\`bash
npm run dev      # Geliştirme sunucusu
npm test         # Testleri çalıştır
npm run build    # Production build
npm run lint     # ESLint çalıştır
npm run format   # Prettier çalıştır
\`\`\`

## Proje Yapısı
\`\`\`
src/
  components/   # Paylaşılan UI bileşenleri
  pages/        # Sayfa bileşenleri
  hooks/        # Custom React hooks
  context/      # React context
  utils/        # Yardımcı fonksiyonlar
  types/        # TypeScript tipleri
  assets/       # Statik dosyalar
\`\`\`

## Bileşen Kuralları
- Fonksiyonel bileşen yaz, class component kullanma
- Props için interface tanımla, type kullanma
- Her bileşen için ayrı dosya oluştur
- Bileşen adları PascalCase, dosya adları kebab-case
- any tipi yasak

## Stil Kuralları
- Tailwind class'larını inline yaz, CSS dosyası oluşturma
- Özel renkler için tailwind.config kullan
- Mobile-first yaklaşım: önce mobil, sonra md: lg: breakpoint ekle
- Dark mode: dark: varyantı kullan

## Erişilebilirlik
- Tüm etkileşimli elemanlara aria-label ekle
- Keyboard navigation destekle
- Renk kontrastı WCAG AA standardını karşılamalı
`,
  },
  {
    id: 'fullstack',
    title: 'Full-Stack (Next.js)',
    description: 'Next.js App Router ile full-stack uygulama.',
    tags: ['Next.js', 'App Router', 'Prisma'],
    content: `# [Proje Adı]

[Uygulamanın amacını açıkla.]

## Teknik Stack
- Framework: Next.js 15 (App Router)
- Dil: TypeScript strict
- Veritabanı: PostgreSQL + Prisma ORM
- Auth: NextAuth.js v5
- Stil: Tailwind CSS
- Deploy: Vercel

## Sık Kullanılan Komutlar
\`\`\`bash
npm run dev          # Geliştirme sunucusu
npm run build        # Production build
npm run db:migrate   # Prisma migration uygula
npm run db:push      # Schema'yı DB'ye push et (dev)
npm run db:studio    # Prisma Studio
npm test             # Testleri çalıştır
\`\`\`

## Klasör Yapısı (App Router)
\`\`\`
app/
  (auth)/       # Auth route grubu
  (dashboard)/  # Dashboard route grubu
  api/          # API route'ları
components/
  ui/           # Genel UI bileşenleri
  forms/        # Form bileşenleri
lib/
  db.ts         # Prisma client
  auth.ts       # NextAuth config
  utils.ts      # Yardımcı fonksiyonlar
\`\`\`

## Kritik Kurallar
- Server Component vs Client Component ayrımına dikkat et
  - Veri çekme: Server Component
  - Etkileşim/state: Client Component ('use client')
- API route'larında her zaman auth kontrolü yap
- Prisma sorgularını lib/db.ts üzerinden çalıştır

## Güvenlik
- .env.local asla Git'e girmesin
- Server Action'larda input validasyonu için Zod kullan
- CSRF koruması: NextAuth otomatik sağlar
- SQL injection: Prisma parametreli sorgu kullan
`,
  },
  {
    id: 'cli',
    title: 'CLI Araç (Node.js)',
    description: 'Terminal araçları ve CLI uygulamaları için.',
    tags: ['CLI', 'Node.js', 'Commander'],
    content: `# [CLI Araç Adı]

[Aracın ne yaptığını tek cümleyle açıkla.]

## Kurulum
\`\`\`bash
npm install -g [paket-adı]
# veya
npx [paket-adı]
\`\`\`

## Teknik Stack
- Runtime: Node.js 20
- CLI Framework: Commander.js
- Dil: TypeScript
- Test: Vitest

## Sık Kullanılan Komutlar
\`\`\`bash
npm run dev      # ts-node ile geliştirme
npm run build    # JavaScript'e derle
npm test         # Testleri çalıştır
npm link         # Global kurulum (test için)
\`\`\`

## Proje Yapısı
\`\`\`
src/
  commands/     # Her CLI komutu ayrı dosya
  utils/        # Yardımcı fonksiyonlar
  types/        # TypeScript tipleri
bin/
  index.ts      # Giriş noktası
\`\`\`

## Geliştirme Kuralları
- Her komut kendi dosyasında tanımlı olmalı
- Kullanıcı dostu hata mesajları yaz (chalk kullan)
- --help otomatik Commander tarafından üretiliyor, açıklamaları kısa tut
- Uzun işlemler için ora (spinner) kullan
- Dosya sistemi işlemlerinde fs/promises kullan

## Hata Yönetimi
- process.exit(1) ile hata kodu dön
- Hata mesajları stderr'e yaz
- --verbose flag ile detaylı log göster
`,
  },
  {
    id: 'opensource',
    title: 'Açık Kaynak Proje',
    description: 'GitHub üzerindeki açık kaynak projeler için.',
    tags: ['GitHub', 'OSS', 'Katkı'],
    content: `# [Proje Adı]

[Projenin amacı ve hedef kitlesi.]

## Teknik Stack
[Kullanılan teknolojileri listele]

## Sık Kullanılan Komutlar
\`\`\`bash
npm install    # Bağımlılıkları kur
npm test       # Tüm testleri çalıştır
npm run build  # Build al
npm run docs   # Dökümantasyon üret
\`\`\`

## Katkı Kuralları
- Her özellik için önce issue aç, sonra PR
- PR başlıkları Conventional Commits formatında
  feat:, fix:, docs:, chore:, refactor:
- Test coverage %80 altına düşürmeme
- Breaking change için BREAKING CHANGE: notu ekle
- Changelog'u güncelle (CHANGELOG.md)

## Commit Mesajı Formatı
\`\`\`
<tip>(<kapsam>): <özet>

[opsiyonel gövde]

[opsiyonel footer]
\`\`\`

## Branch Stratejisi
- main: kararlı, sürüm etiketleri burada
- develop: aktif geliştirme
- feature/[isim]: yeni özellikler
- fix/[isim]: hata düzeltmeleri

## Yayın Süreci
1. CHANGELOG.md güncelle
2. package.json versiyonu artır (semver)
3. git tag v[versiyon]
4. GitHub Release oluştur
5. npm publish

## Güvenlik
- Güvenlik açıklarını issue yerine security@[email] adresine bildir
- Bağımlılıkları haftalık güncelle (Dependabot aktif)
`,
  },
  {
    id: 'monorepo',
    title: 'Monorepo (Turborepo)',
    description: 'Birden fazla paket içeren monorepo yapısı.',
    tags: ['Monorepo', 'Turborepo', 'pnpm'],
    content: `# [Monorepo Adı]

[Monoreponun kapsamı: hangi uygulamalar ve paketler var?]

## Araçlar
- Paket yöneticisi: pnpm
- Build sistemi: Turborepo
- Dil: TypeScript (her paket için ayrı tsconfig)

## Repo Yapısı
\`\`\`
apps/
  web/          # Next.js web uygulaması
  api/          # Express API
  docs/         # Dökümantasyon sitesi
packages/
  ui/           # Paylaşılan UI bileşenleri
  config/       # Paylaşılan tsconfig, eslint config
  utils/        # Paylaşılan yardımcı fonksiyonlar
  types/        # Paylaşılan TypeScript tipleri
\`\`\`

## Sık Kullanılan Komutlar
\`\`\`bash
pnpm install              # Tüm bağımlılıkları kur
pnpm dev                  # Tüm uygulamaları başlat
pnpm build                # Tüm paketleri build et
pnpm test                 # Tüm testleri çalıştır

# Belirli workspace için:
pnpm --filter web dev
pnpm --filter @repo/ui build
\`\`\`

## Geliştirme Kuralları
- Paylaşılan kod packages/ altında olmalı, apps/ içinde tekrarlama
- Her paket kendi package.json'ında bağımlılıklarını tanımlamalı
- Internal paketleri @repo/ scope'u ile tanımla
- Circular dependency oluşturma

## Build Sırası
Turborepo otomatik yönetir, ancak bağımlılık sırası:
packages/config → packages/types → packages/utils → packages/ui → apps/*
`,
  },
]

export default function ClaudeMdSablonlari() {
  const [selected, setSelected] = useState<Template | null>(null)

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          CLAUDE.md Şablon Galerisi
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Proje tipine göre hazır şablon seç, kopyala ve kendi projenle özelleştir.
        </p>
      </div>

      {/* Şablon kartları */}
      {!selected && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {templates.map(t => (
            <button
              key={t.id}
              onClick={() => setSelected(t)}
              className="text-left rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-sm transition-all group space-y-3"
            >
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {t.title}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{t.description}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {t.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 group-hover:underline">
                Şablonu görüntüle →
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Şablon detay görünümü */}
      {selected && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelected(null)}
              className="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              ← Geri dön
            </button>
            <CopyButton text={selected.content} />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{selected.title}</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">{selected.description}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {selected.tags.map(tag => (
              <span
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <pre className="whitespace-pre-wrap rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-6 text-sm text-gray-800 dark:text-gray-200 font-mono leading-relaxed overflow-x-auto">
            {selected.content}
          </pre>

          <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800/50 rounded-lg p-4 text-sm text-indigo-700 dark:text-indigo-300">
            <strong>Nasıl kullanılır:</strong> Şablonu kopyala, proje köküne{' '}
            <code className="font-mono bg-indigo-100 dark:bg-indigo-900/40 px-1 rounded">CLAUDE.md</code>{' '}
            olarak kaydet, köşeli parantez içindeki alanları kendi projenle doldur.
          </div>
        </div>
      )}
    </div>
  )
}
