import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Mcp() {
  return (
    <ContentPage
      title="MCP — Model Context Protocol"
      readingTime={9}
      prev={{ label: 'Skills', path: '/seviye/2/skills' }}
      next={{ label: 'Sub-Agents', path: '/seviye/3/sub-agents' }}
    >
      {/* Tuzak */}
      <div className="rounded-lg border border-red-200 dark:border-red-400/30 bg-red-50 dark:bg-red-900/10 px-4 py-3 flex gap-3 items-start">
        <span className="text-red-500 dark:text-red-400 text-base leading-none mt-0.5 shrink-0">⚠</span>
        <div>
          <span className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">Bu Seviyenin Tuzağı</span>
          <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">Context rot başladı, fark etmedin bile — bağladığın MCP sunucuları context'i sessizce tüketiyor.</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">MCP Nedir?</h2>
        <p>
          MCP (Model Context Protocol), Claude'un harici sistemlere — veritabanları, API'ler,
          dosya sistemleri, web servisleri — bağlanmasını sağlayan açık bir protokoldür.
          Anthropic tarafından geliştirilen bu standart, her entegrasyon için ayrı kod
          yazmak yerine tek bir arayüz sunar.
        </p>
        <p>
          MCP sunucusu eklemek, Claude'a yeni bir araç vermek gibidir: artık o kaynaktan
          okuyabilir, sorgu çalıştırabilir veya aksiyonlar tetikleyebilir.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">MCP Sunucusu Eklemek</h2>
        <CodeBlock lang="bash" code={`# Proje düzeyinde (sadece bu proje)
claude mcp add postgres-db \\
  npx @modelcontextprotocol/server-postgres \\
  postgresql://localhost/mydb

# Kullanıcı düzeyinde (tüm projelerde)
claude mcp add -s user filesystem \\
  npx @modelcontextprotocol/server-filesystem /home/user/docs

# Mevcut sunucuları listele
claude mcp list

# Sunucu kaldır
claude mcp remove postgres-db`} />
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Sunucu bilgileri{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">.claude/settings.json</code>{' '}
          dosyasına kaydedilir. Git'e ekleyebilir, ekiple paylaşabilirsin.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Popüler MCP Sunucuları</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden divide-y divide-gray-100 dark:divide-border-subtle">
          {[
            ['@modelcontextprotocol/server-filesystem', 'Dosya sistemi okuma/yazma'],
            ['@modelcontextprotocol/server-postgres', 'PostgreSQL sorgu çalıştırma'],
            ['@modelcontextprotocol/server-github', 'GitHub repo, PR ve issue yönetimi'],
            ['@modelcontextprotocol/server-brave-search', 'Brave arama motoru entegrasyonu'],
            ['@modelcontextprotocol/server-slack', 'Slack kanal ve mesaj erişimi'],
            ['@modelcontextprotocol/server-puppeteer', 'Tarayıcı otomasyonu'],
            ['@modelcontextprotocol/server-sqlite', 'SQLite veritabanı işlemleri'],
            ['@modelcontextprotocol/server-google-maps', 'Harita ve konum verileri'],
          ].map(([pkg, desc]) => (
            <div key={pkg} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-4 py-3 bg-white dark:bg-surface-1">
              <code className="shrink-0 text-xs font-mono text-indigo-600 dark:text-gold-400">
                {pkg}
              </code>
              <span className="text-sm text-gray-600 dark:text-ink-muted">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Örnek: GitHub MCP ile PR Yönetimi</h2>
        <CodeBlock lang="bash" code={`# GitHub MCP sunucusunu ekle
claude mcp add -s user github \\
  npx @modelcontextprotocol/server-github

# Ortam değişkenini ayarla
export GITHUB_PERSONAL_ACCESS_TOKEN="ghp_..."

# Artık Claude GitHub'a erişebilir:
claude "açık PR'ları listele ve review bekleyenleri vurgula"
claude "issue #42'yi analiz et ve çözüm öner"`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Örnek: PostgreSQL MCP ile DB Analizi</h2>
        <CodeBlock lang="bash" code={`# PostgreSQL sunucusunu ekle
claude mcp add db \\
  npx @modelcontextprotocol/server-postgres \\
  "postgresql://user:pass@localhost:5432/mydb"

# Şimdi Claude DB'ye doğrudan erişebilir:
claude "users tablosundaki son 30 günde kayıt olmayan kullanıcıları listele"
claude "en yavaş 5 sorguyu analiz et ve index öner"`} />
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-400/20 rounded-lg p-4 text-sm text-red-700 dark:text-red-300">
          <strong>Dikkat:</strong> Production DB'ye bağlanma. Read-only kullanıcı oluştur:
          <CodeBlock lang="sql" code={`CREATE USER claude_readonly WITH PASSWORD 'güvenli-şifre';
GRANT CONNECT ON DATABASE mydb TO claude_readonly;
GRANT USAGE ON SCHEMA public TO claude_readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO claude_readonly;`} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Oturum İçinde MCP Durumu</h2>
        <CodeBlock lang="bash" code={`# Aktif MCP sunucularını ve araçlarını gör
/mcp

# Örnek çıktı:
# ● postgres-db (connected)
#   Tools: query, list_tables, describe_table
# ● github (connected)
#   Tools: list_prs, create_issue, get_file`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Kendi MCP Sunucunu Yaz</h2>
        <p>
          TypeScript veya Python ile kendi MCP sunucunu yazabilirsin. SDK'lar resmi olarak desteklenmektedir.
        </p>
        <CodeBlock lang="typescript" code={`import { Server } from '@modelcontextprotocol/sdk/server/index.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'

const server = new Server(
  { name: 'benim-sunucum', version: '1.0.0' },
  { capabilities: { tools: {} } }
)

server.setRequestHandler('tools/list', async () => ({
  tools: [{
    name: 'hello',
    description: 'Selamlama mesajı döner',
    inputSchema: {
      type: 'object',
      properties: { name: { type: 'string' } },
    },
  }],
}))

server.setRequestHandler('tools/call', async (req) => {
  if (req.params.name === 'hello') {
    return { content: [{ type: 'text', text: \`Merhaba \${req.params.arguments?.name}!\` }] }
  }
})

const transport = new StdioServerTransport()
await server.connect(transport)`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Güvenlik Notları</h2>
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-400/20 rounded-lg p-4 text-sm text-red-700 dark:text-red-300 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider">mcp sunucuları güçlüdür — dikkatli kullan:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Yalnızca güvenilir kaynaklardan MCP sunucusu ekle</li>
            <li>Veritabanı sunucularına read-only kullanıcıyla bağlan</li>
            <li>API token'larını ortam değişkeninde tut, sunucu komutuna yazma</li>
            <li>Üçüncü taraf sunucuların kaynak kodunu incele — prompt injection riski var</li>
            <li>Production sistemlere bağlı sunucularda <code className="font-mono bg-red-100 dark:bg-red-900/20 px-1 rounded">blockedTools</code> kullan</li>
          </ul>
        </div>
      </section>

      <Quiz
        question="MCP sunucusu eklemek ne anlama gelir?"
        options={[
          { label: 'A', text: 'Claude Code\'un yeni bir modele geçmesi' },
          { label: 'B', text: 'Claude Code\'a harici bir sisteme erişim aracı eklemek' },
          { label: 'C', text: 'Proje dizinine yeni bir konfigürasyon dosyası oluşturmak' },
          { label: 'D', text: 'Claude\'un internete bağlanmasını sağlamak' },
          { label: 'E', text: 'Yeni bir slash komutu tanımlamak' },
        ]}
        correct="B"
        explanation="MCP sunucuları Claude'a yeni araçlar sağlar — veritabanı sorgusu çalıştır, GitHub PR oluştur, dosya sistemi tara gibi. Her sunucu farklı bir harici sisteme standart bir protokol üzerinden erişim verir. Slash komutlarından farklıdır: slash komutlar prompt şablonu iken MCP araçları gerçek sistem entegrasyonlarıdır."
      />

      <PageNote />
    </ContentPage>
  )
}
