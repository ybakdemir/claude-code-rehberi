import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function ClaudeMd() {
  return (
    <ContentPage
      title="CLAUDE.md"
      readingTime={8}
      prev={{ label: 'Kurulum', path: '/seviye/1/kurulum' }}
      next={{ label: 'Temel Komutlar', path: '/seviye/1/temel-komutlar' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">CLAUDE.md Nedir ve Neden Şart?</h2>
        <p>
          CLAUDE.md, Claude Code'un her oturumda <strong>otomatik olarak context'e eklediği</strong>{' '}
          Markdown dosyasıdır. Projen hakkında bilgi, çalışma kuralları ve sık kullanılan
          komutları buraya yazarsın — böylece her seferinde açıklamak zorunda kalmazsın.
        </p>
        <p>
          Düşün: iş arkadaşına projeyi devrettiğinde ne söylerdin? İşte o bilgiler CLAUDE.md'ye gider.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">"Bunu Kaldırırsam Claude Hata Yapar mı?" Testi</h2>
        <p>
          CLAUDE.md şişmenin en büyük nedeni her şeyi yazmak istemek. Tek bir filtre sorusu
          bunu önler: <strong>"Bu satırı kaldırırsam Claude daha kötü iş çıkarır mı?"</strong>
        </p>
        <p>
          Cevap "hayır" ise o satır CLAUDE.md'ye girmiyor. Cevap "evet" ise — hangi komut
          çalıştırılmalı, hangi dosyalara dokunulmamalı, hangi kısıtlamalar var — giriyor.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-900/10 p-4 space-y-2">
            <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">ekle ✓</p>
            <ul className="text-sm text-emerald-700 dark:text-emerald-300 space-y-1 list-disc list-inside">
              <li>Build/test/lint komutları</li>
              <li>Güvenlik kısıtlamaları</li>
              <li>Proje mimarisi kararları</li>
              <li>Dokunulmaması gereken dosyalar</li>
              <li>Compact instructions bölümü</li>
            </ul>
          </div>
          <div className="rounded-lg border border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/10 p-4 space-y-2">
            <p className="text-xs font-mono font-semibold text-red-500 dark:text-red-400 uppercase tracking-wider">ekleme ✗</p>
            <ul className="text-sm text-red-700 dark:text-red-300 space-y-1 list-disc list-inside">
              <li>API key veya şifreler</li>
              <li>Zaten koddan anlaşılan şeyler</li>
              <li>Geçici notlar veya TODO'lar</li>
              <li>300+ satır genel açıklama</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">CLAUDE.md vs .claude/rules/*.md</h2>
        <p>İki farklı mekanizma var ve her biri farklı amaç için tasarlandı:</p>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Mekanizma</th>
                <th className="text-left px-4 py-3 font-medium">Ne zaman yüklenir?</th>
                <th className="text-left px-4 py-3 font-medium">Kullanım</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              <tr className="bg-white dark:bg-surface-1">
                <td className="px-4 py-3 font-mono text-xs text-indigo-600 dark:text-gold-400">CLAUDE.md</td>
                <td className="px-4 py-3 text-gray-700 dark:text-ink-muted">Her oturumda otomatik</td>
                <td className="px-4 py-3 text-gray-500 dark:text-ink-faint">Her zaman geçerli kurallar</td>
              </tr>
              <tr className="bg-white dark:bg-surface-1">
                <td className="px-4 py-3 font-mono text-xs text-indigo-600 dark:text-gold-400">.claude/rules/*.md</td>
                <td className="px-4 py-3 text-gray-700 dark:text-ink-muted">paths/globs eşleşince</td>
                <td className="px-4 py-3 text-gray-500 dark:text-ink-faint">Belirli dosya/klasöre özgü kurallar</td>
              </tr>
            </tbody>
          </table>
        </div>
        <CodeBlock lang="markdown" code={`# .claude/rules/frontend.md
---
paths:
  - "src/components/**"
  - "src/pages/**"
---

## Frontend Kuralları
- Tailwind class inline yaz, CSS dosyası oluşturma
- Her bileşen için ayrı test dosyası
- Props için interface kullan, type değil`} />
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Bu kural yalnızca <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">src/components/</code>{' '}
          veya <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">src/pages/</code> içinde
          çalışırken yüklenir. CLAUDE.md'yi şişirmez.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">İyi CLAUDE.md Örneği (≤ 200 satır)</h2>
        <CodeBlock lang="markdown" code={`# myapp

TypeScript tabanlı REST API. Kullanıcı kimlik doğrulama
ve fatura yönetimi sağlar.

## Stack
- Node.js 20, Express 5, TypeScript strict
- PostgreSQL + Prisma ORM
- Vitest + Supertest
- Auth: JWT (RS256)

## Komutlar
\`\`\`bash
npm run dev        # Hot-reload geliştirme
npm test           # Vitest çalıştır
npm run build      # tsc + esbuild
npm run db:migrate # Prisma migration
\`\`\`

## Kurallar
- any tipi yasak, strict TypeScript
- Her endpoint için controller + service + test
- logger kullan (src/lib/logger.ts), console.log yasak
- .env asla commit etme

## Yasak
- Production DB'ye direkt bağlanma
- rm -rf olmadan silme işlemi yapma
- Migration olmadan schema değiştirme

## Compact Instructions
Özet şunları içersin: tamamlanan görevler, açık kararlar,
bir sonraki adım, değiştirilen dosyalar.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Kötü CLAUDE.md Örneği</h2>
        <div className="rounded-lg border border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/10 p-4 text-sm text-red-700 dark:text-red-300 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider">bunları yapma:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>500+ satır genel JavaScript/TypeScript kılavuzu eklemek</li>
            <li>Her kütüphanenin tüm API'sini açıklamak</li>
            <li>
              <code className="font-mono bg-red-100 dark:bg-red-900/20 px-1 rounded">API_KEY=sk-ant-...</code>{' '}
              gibi secret yazmak
            </li>
            <li>"Her zaman nazik ol, her zaman Türkçe cevap ver" gibi gereksiz kişilik talimatları</li>
            <li>TODO listesi ve geçici notlar</li>
          </ul>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">CLAUDE.md Hiyerarşisi</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-ink-muted">
          <li>
            <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">~/.claude/CLAUDE.md</code>
            {' '}— tüm projelerinde geçerli kullanıcı kuralları
          </li>
          <li>
            <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">./CLAUDE.md</code>
            {' '}— proje genelinde geçerli kurallar
          </li>
          <li>
            <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">./.claude/rules/*.md</code>
            {' '}— paths/globs ile belirli dosyalara özgü
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">@import ile Modüler CLAUDE.md</h2>
        <p>
          Büyük projelerde CLAUDE.md'yi <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">@import</code> ile
          parçalara bölebilirsin — ana dosya küçük kalır, detaylar ayrı dosyalarda:
        </p>
        <CodeBlock lang="markdown" code={`# CLAUDE.md (ana dosya — kısa tut)

TypeScript + React projesi.

## Komutlar
\`\`\`bash
npm run dev && npm test && npm run build
\`\`\`

@import .claude/rules/frontend.md
@import .claude/rules/backend.md
@import .claude/rules/security.md`} />
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Import edilen dosyalar otomatik yüklenir. paths/globs olmadan da çalışır.
        </p>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          CLAUDE.md'yi ≤ 200 satırda tut. Her eklediğin satır için "bunu kaldırırsam Claude
          daha kötü iş çıkarır mı?" sorusunu sor. Cevap "hayır" ise ekleme.
          Büyük projeler için <code className="font-mono bg-amber-100 dark:bg-gold-900/20 px-1 rounded">.claude/rules/*.md</code>{' '}
          ile parçala.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> /init komutunu kullanarak bu proje için bir CLAUDE.md
> taslağı oluştur. Şu bölümleri mutlaka ekle:
> - Sık kullanılan komutlar (build, test, lint)
> - Güvenlik kısıtlamaları
> - Compact instructions
> Dosyayı ≤ 200 satırda tut.`} />
      </section>

      <Quiz
        question="CLAUDE.md'ye hangi içerik KESINLIKLE eklenmemelidir?"
        options={[
          { label: 'A', text: 'npm run test — test çalıştırma komutu' },
          { label: 'B', text: 'ANTHROPIC_API_KEY=sk-ant-api03-... — API anahtarı' },
          { label: 'C', text: 'Production DB\'ye direkt bağlanma — güvenlik kısıtlaması' },
          { label: 'D', text: 'Compact instructions — özet politikası' },
          { label: 'E', text: 'src/ altındaki dosya yapısının kısa açıklaması' },
        ]}
        correct="B"
        explanation="API key ve şifreler CLAUDE.md'ye (veya herhangi bir Git'e giren dosyaya) asla yazılmamalı. CLAUDE.md Git'e commit edilir, yani tüm ekip ve potansiyel olarak herkesle paylaşılır. Secret'lar .env dosyasında tutulmalı ve .gitignore'a eklenmeli."
      />

      <PageNote />
    </ContentPage>
  )
}
