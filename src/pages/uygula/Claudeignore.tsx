import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Claudeignore() {
  return (
    <ContentPage
      title=".claudeignore"
      readingTime={5}
      prev={{ label: 'Deploy', path: '/uygula/deploy' }}
    >
      <p>
        <code className="font-mono text-sm bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded">.claudeignore</code>{' '}
        dosyası, Claude Code'un <strong>erişmemesini istediğin</strong> dosya ve klasörleri
        tanımlar. Tıpkı <code className="font-mono text-sm bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded">.gitignore</code> gibi
        çalışır — ama Git yerine Claude Code için.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Neden Gerekli?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-lg border border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/5 p-4">
          <p className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mb-2">.claudeignore olmadan</p>
          <ul className="text-sm text-red-700 dark:text-red-300 space-y-1 list-disc list-inside">
            <li>node_modules context'i doldurur</li>
            <li>Hassas config dosyaları okunabilir</li>
            <li>Binary dosyalar gereksiz token tüketir</li>
            <li>Build çıktıları analizi karmaşıklaştırır</li>
          </ul>
        </div>
        <div className="rounded-lg border border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-900/5 p-4">
          <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">.claudeignore ile</p>
          <ul className="text-sm text-emerald-700 dark:text-emerald-300 space-y-1 list-disc list-inside">
            <li>Context temiz ve verimli</li>
            <li>Hassas dosyalar korunmuş</li>
            <li>Token maliyeti düşük</li>
            <li>Claude sadece kaynak koda odaklanır</li>
          </ul>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Örnek .claudeignore</h2>
      <CodeBlock lang="bash" code={`# Bağımlılıklar — zaten bilinen şeyler
node_modules/
vendor/
.pnp/

# Build çıktıları — kaynak değil
dist/
build/
.next/
out/
.nuxt/

# Hassas dosyalar
.env
.env.*
secrets/
*.pem
*.key
*.cert

# Binary ve medya dosyaları
*.png
*.jpg
*.jpeg
*.gif
*.svg
*.ico
*.woff
*.woff2
*.ttf

# Loglar ve geçici dosyalar
*.log
*.tmp
.DS_Store
Thumbs.db
coverage/
.nyc_output/

# IDE ve editor dosyaları
.vscode/
.idea/
*.swp

# Test fixture'ları (büyükse)
# __fixtures__/
# __mocks__/large-data/`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">.claudeignore ve Maliyet</h2>
      <p>
        Claude Code bir dosya okuduğunda o dosyanın tüm içeriği context'e girer.
        <code className="font-mono text-sm bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded mx-1">node_modules/</code>
        içinde 10.000 dosya varsa ve Claude yanlışlıkla oraya bakıyorsa, context hızla dolar
        ve maliyetin artar.
      </p>
      <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
            <tr>
              <th className="text-left px-4 py-3 font-medium">Dosya Türü</th>
              <th className="text-left px-4 py-3 font-medium">Yaklaşık Token</th>
              <th className="text-left px-4 py-3 font-medium">Karar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
            {[
              ['node_modules/ (tipik)', '500K–2M+', 'Her zaman ignore et'],
              ['dist/ (build)', '50K–200K', 'Ignore et — kaynak koddan türetilir'],
              ['*.log dosyaları', '10K–100K', 'Ignore et'],
              ['coverage/ raporu', '20K–80K', 'Ignore et'],
              ['*.png, *.jpg', 'N/A (binary)', 'Ignore et — Claude okuyamaz'],
            ].map(([type, tokens, decision]) => (
              <tr key={type} className="bg-white dark:bg-surface-1">
                <td className="px-4 py-3 font-mono text-xs text-gray-700 dark:text-ink-muted">{type}</td>
                <td className="px-4 py-3 text-red-500 dark:text-red-400 font-mono text-xs">{tokens}</td>
                <td className="px-4 py-3 text-gray-500 dark:text-ink-faint text-xs">{decision}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">.claudeignore vs .gitignore</h2>
      <p>
        İkisi farklı amaç için. Genellikle .gitignore'u başlangıç noktası olarak kullanıp
        Claude'a özgü eklemeler yapılır:
      </p>
      <CodeBlock lang="bash" code={`# .gitignore'u .claudeignore'a kopyala, sonra özelleştir
cp .gitignore .claudeignore

# Ek olarak: binary dosyalar, büyük fixture'lar, vb.
echo "*.png" >> .claudeignore
echo "*.jpg" >> .claudeignore
echo "__fixtures__/large/" >> .claudeignore`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Claude Code'dan .claudeignore Oluşturmasını İste</h2>
      <CodeBlock lang="bash" code={`> Bu projenin dosya yapısını incele.
> Context verimliliğini artırmak için .claudeignore dosyası oluştur.
> node_modules, build çıktıları, binary dosyalar ve hassas config
> dosyalarını dahil et. Projeye özgü eklemeler öner.`} />

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5 mt-6">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Proje başlarken yapılacak üç şey: <code className="font-mono text-xs">.gitignore</code>,{' '}
          <code className="font-mono text-xs">CLAUDE.md</code>,{' '}
          <code className="font-mono text-xs">.claudeignore</code>. Bu üçlü hem Git'i hem
          Claude Code'u temiz tutar, token maliyetini minimuma indirir.
        </p>
      </div>

      <Quiz
        question=".claudeignore dosyasına MUTLAKA eklenmesi gereken klasör hangisidir?"
        options={[
          { label: 'A', text: 'src/ — kaynak kod' },
          { label: 'B', text: 'tests/ — test dosyaları' },
          { label: 'C', text: 'node_modules/ — bağımlılıklar' },
          { label: 'D', text: 'docs/ — belgeler' },
          { label: 'E', text: '.github/ — CI/CD config' },
        ]}
        correct="C"
        explanation="node_modules/ her projede bulunur ve milyonlarca satır kod içerebilir. Claude Code bu klasörü okumaya çalışırsa context hızla dolar, token maliyeti astronomik artar ve asıl kaynak koda yer kalmaz. .claudeignore'daki ilk satır her zaman node_modules/ olmalı."
      />

      <PageNote />
    </ContentPage>
  )
}
