import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'

export default function Guvenlik() {
  return (
    <ContentPage
      title="Güvenlik & İzinler"
      readingTime={9}
      prev={{ label: 'CI/CD Entegrasyonu', path: '/seviye/4/cicd' }}
      next={{ label: 'Takım Kullanımı', path: '/seviye/5/takim' }}
    >
      {/* Tuzak */}
      <div className="rounded-lg border border-red-200 dark:border-red-400/30 bg-red-50 dark:bg-red-900/10 px-4 py-3 flex gap-3 items-start">
        <span className="text-red-500 dark:text-red-400 text-base leading-none mt-0.5 shrink-0">⚠</span>
        <div>
          <span className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">Bu Seviyenin Tuzağı</span>
          <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">Worktrees kurmadan agent başlattın, her şey karıştı — izin katmanlarını yapılandırmadan production'a dokundun.</p>
        </div>
      </div>

      <p>
        Claude Code güçlü bir araçtır — dosya okur, komut çalıştırır, network isteği atar.
        Bu güç, bilinçli izin yönetimi gerektirir. Bu sayfada production ortamında
        güvenli kullanım için gerekli yapılandırmaları öğreneceksin.
      </p>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">İzin sistemi</h2>
      <p>
        Claude Code üç katmanlı izin sistemi kullanır. Daha kısıtlayıcı olan kazanır:
      </p>
      <div className="space-y-2 mt-3">
        {[
          { label: 'Global', path: '~/.claude/settings.json', desc: 'Tüm projelere uygulanır.' },
          { label: 'Proje', path: '.claude/settings.json', desc: 'Sadece bu repo için geçerli. Git\'e eklenebilir.' },
          { label: 'Lokal', path: '.claude/settings.local.json', desc: 'Kişisel, git\'e ekleme. .gitignore\'a ekle.' },
        ].map((item, i) => (
          <div key={item.label} className="flex items-start gap-4 rounded-lg border border-gray-200 dark:border-border-muted p-4">
            <span className="text-xs font-mono w-5 h-5 rounded-full bg-indigo-100 dark:bg-gold-900/30 text-indigo-700 dark:text-gold-400 flex items-center justify-center shrink-0 mt-0.5">
              {i + 1}
            </span>
            <div>
              <span className="text-sm font-semibold text-gray-800 dark:text-ink-bright">{item.label}</span>
              <code className="block font-mono text-xs text-gray-400 dark:text-ink-faint mt-0.5">{item.path}</code>
              <p className="text-sm text-gray-600 dark:text-ink-muted mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">allowedTools & blockedTools</h2>
      <CodeBlock lang="json" code={`// .claude/settings.json
{
  // Sadece bu araçlara izin ver
  "allowedTools": [
    "Read",
    "Write",
    "Edit",
    "Bash(npm run *)",
    "Bash(git *)"
  ],

  // Bu araçları her zaman engelle
  "blockedTools": [
    "WebFetch",
    "Bash(rm -rf *)",
    "Bash(curl *)"
  ]
}`} />

      <p className="text-sm text-gray-600 dark:text-ink-muted">
        <code className="font-mono text-xs text-indigo-600 dark:text-gold-400">Bash(npm run *)</code> sözdizimi
        glob pattern destekler — sadece <code className="font-mono text-xs">npm run</code> ile başlayan
        bash komutlarına izin ver demek.
      </p>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">API anahtarı güvenliği</h2>
      <CodeBlock lang="bash" code={`# Asla böyle yapma:
export ANTHROPIC_API_KEY="sk-ant-..." # shell history'e kaydedilir

# Doğru yol — .env dosyası (git'e ekleme!)
echo 'ANTHROPIC_API_KEY=sk-ant-...' >> ~/.env
echo 'source ~/.env' >> ~/.zshrc  # ya da ~/.bashrc

# .gitignore'a ekle
echo '.env' >> .gitignore
echo '.claude/settings.local.json' >> .gitignore`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Sandbox modu</h2>
      <p>
        Güvenilmeyen ortamlarda ya da deney amaçlı kullanımda Claude Code'u
        sandbox içinde çalıştır:
      </p>
      <CodeBlock lang="bash" code={`# Docker ile izole ortam
docker run --rm -it \\
  -v $(pwd):/workspace \\
  -w /workspace \\
  -e ANTHROPIC_API_KEY=$ANTHROPIC_API_KEY \\
  --network none \\  # network erişimi kapat
  node:20 \\
  npx @anthropic-ai/claude-code`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">MCP sunucu güvenliği</h2>
      <div className="rounded-xl border border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/5 p-5">
        <p className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 mb-2 uppercase tracking-widest">dikkat</p>
        <ul className="space-y-2 text-sm text-gray-600 dark:text-ink-muted">
          <li>— MCP sunucuları Claude ile aynı izinlere sahiptir. Sadece güvendiğin sunucuları ekle.</li>
          <li>— NPM'den yüklenen MCP araçlarını kaynak kodundan incele.</li>
          <li>— Üçüncü taraf MCP sunucuları prompt injection saldırısı yapabilir.</li>
          <li>— Production veritabanına bağlı MCP sunucularında <code className="font-mono text-xs">blockedTools</code> kullan.</li>
        </ul>
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Denetim logu</h2>
      <p>
        Claude Code'un yaptığı tüm araç çağrılarını loglamak için PostToolUse hook'u kullan:
      </p>
      <CodeBlock lang="json" code={`{
  "hooks": {
    "PostToolUse": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo \\"$(date -u +%Y-%m-%dT%H:%M:%SZ) $CLAUDE_TOOL_NAME\\" >> ~/.claude/audit.log"
          }
        ]
      }
    ]
  }
}`} />
    </ContentPage>
  )
}
