import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Skills() {
  return (
    <ContentPage
      title="Skills (Slash Komutları)"
      readingTime={7}
      prev={{ label: 'Prompt Mühendisliği', path: '/seviye/2/prompt-muhendisligi' }}
      next={{ label: 'MCP', path: '/seviye/3/mcp' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Skill Nedir?</h2>
        <p>
          Skill'ler, tekrar kullandığın prompt şablonlarını{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">/komut-adı</code>{' '}
          olarak kaydetmeni sağlar. Markdown dosyası olarak tanımlanır ve oturum içinde slash
          komutu gibi çağrılır.
        </p>
        <div className="bg-indigo-50 dark:bg-gold-900/10 border border-indigo-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-indigo-700 dark:text-gold-300">
          Skill'ler <strong>Claude Code'u genişletmenin</strong> en kolay yoludur.
          Kod yazmana gerek yok — sadece Markdown.
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Yerleşik Skill'ler</h2>
        <p>Claude Code bazı skill'lerle hazır gelir:</p>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden divide-y divide-gray-100 dark:divide-border-subtle">
          {[
            ['/review', 'Mevcut branch\'i code review yap'],
            ['/init', 'Proje için CLAUDE.md oluştur'],
            ['/security-review', 'Güvenlik açıklarını tara'],
            ['/pr-comments', 'GitHub PR yorumlarını analiz et'],
            ['/ultrareview', 'Multi-agent paralel code review (ücretli)'],
          ].map(([cmd, desc]) => (
            <div key={cmd} className="flex items-center gap-4 px-4 py-3 bg-white dark:bg-surface-1">
              <code className="shrink-0 font-mono text-sm text-indigo-600 dark:text-gold-400 bg-indigo-50 dark:bg-gold-900/10 px-2 py-0.5 rounded">
                {cmd}
              </code>
              <span className="text-sm text-gray-600 dark:text-ink-muted">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Kendi Skill'ini Yaz</h2>
        <p>Skill dosyaları iki yerde tutulabilir:</p>
        <ul className="list-disc list-inside space-y-1.5 text-gray-700 dark:text-ink-muted text-sm">
          <li>
            <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">~/.claude/commands/</code>
            {' '}— tüm projelerinde kullanılabilir (kullanıcı geneli)
          </li>
          <li>
            <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">.claude/commands/</code>
            {' '}— sadece bu projede geçerli (proje geneli)
          </li>
        </ul>
        <p>Dosya adı, slash komutunun adını belirler:</p>
        <CodeBlock lang="bash" code={`# Oluştur
mkdir -p ~/.claude/commands
touch ~/.claude/commands/commit-yaz.md

# Artık oturumda /commit-yaz ile çağırabilirsin`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Skill Dosyası Yapısı</h2>
        <p>
          Bir skill dosyası düz Markdown'dır.{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">{'$ARGUMENTS'}</code>
          {' '}ile slash komutuna argüman geçilebilir.
        </p>
        <CodeBlock lang="markdown" code={`# Commit Mesajı Yaz

Staged değişikliklere bak ve aşağıdaki kurallara göre
bir Git commit mesajı oluştur:

- Türkçe yaz
- Format: <tip>: <özet> (max 72 karakter)
- Tipler: feat, fix, docs, refactor, test, chore
- Gerekirse body ekle

$ARGUMENTS varsa ek bağlam olarak kullan.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Gerçek Örnekler</h2>
        <CodeBlock lang="markdown" code={`# ~/.claude/commands/pr-hazirla.md
# Kullanım: /pr-hazirla

git diff main...HEAD çıktısına bak.
Şunları yap:
1. Değişiklikleri özetle (madde madde)
2. Test planı oluştur
3. PR başlığı ve açıklaması yaz (Türkçe)
4. Potansiyel riskleri listele`} />
        <CodeBlock lang="markdown" code={`# ~/.claude/commands/bug-raporu.md
# Kullanım: /bug-raporu <hata mesajı>

Kullanıcı şu hatayı aldı: $ARGUMENTS

Adımları takip et:
1. Hatanın kaynağını tespit et
2. Etkilenen dosyaları listele
3. Düzeltme öner
4. Benzer hatalar için önlem öner`} />
        <CodeBlock lang="markdown" code={`# ~/.claude/commands/guncelle.md
# Kullanım: /guncelle <bağımlılık>

$ARGUMENTS bağımlılığını güvenli şekilde güncelle:
1. Mevcut sürümü kontrol et
2. Breaking change'leri listele
3. package.json'u güncelle
4. Gerekli kod değişikliklerini yap
5. Test çalıştır, geçtiğini doğrula`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Alt Klasörlerle Gruplama</h2>
        <p>
          Skill'leri kategorilere ayırmak için alt klasör kullan.
          Klasör adı namespace prefix olur:
        </p>
        <CodeBlock lang="bash" code={`# Dosya yapısı:
.claude/commands/
├── git/
│   ├── commit.md     → /git:commit
│   └── pr.md         → /git:pr
├── test/
│   ├── unit.md       → /test:unit
│   └── e2e.md        → /test:e2e
└── db/
    └── migrate.md    → /db:migrate`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Skill İpuçları</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-ink-muted text-sm">
          <li>Skill dosyalarını Git'e ekle — ekiple paylaş</li>
          <li>Skill içinde başka araçlara referans verebilirsin (<code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">@dosya</code>, <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">! komut</code>)</li>
          <li>Oturum açıkken yeni skill eklersen yeniden başlatmana gerek yok</li>
          <li>CLAUDE.md'deki kurallara uymayan skill'ler çakışabilir — dikkatli yaz</li>
          <li>Karmaşık skill'lerde adım adım yönergeler kullan, tek blok prompt değil</li>
        </ul>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Aynı prompt'u üç kez yazdıysan skill yap. Skill yazmak 5 dakika, her tekrarda kazandığın zaman birikerek geri döner.
          Ekiple paylaşılan skill'ler organizasyonun "Claude dili"ni standardize eder.
        </p>
      </div>

      <Quiz
        question="~/.claude/commands/git/commit.md dosyasını oluşturdun. Bu skill'i nasıl çağırırsın?"
        options={[
          { label: 'A', text: '/commit' },
          { label: 'B', text: '/git/commit' },
          { label: 'C', text: '/git:commit' },
          { label: 'D', text: 'git commit komutu olduğu için otomatik çalışır' },
          { label: 'E', text: '/commands/git/commit' },
        ]}
        correct="C"
        explanation="Alt klasördeki skill dosyaları 'klasör:dosyaadı' formatında çağrılır. git/ klasörü namespace prefix olur: /git:commit. Bu sayede farklı kategorilerdeki aynı isimli skill'ler çakışmaz."
      />

      <PageNote />
    </ContentPage>
  )
}
