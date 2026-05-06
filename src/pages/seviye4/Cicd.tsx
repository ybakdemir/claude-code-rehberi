import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'

export default function Cicd() {
  return (
    <ContentPage
      title="CI/CD Entegrasyonu"
      readingTime={10}
      prev={{ label: 'Hooks', path: '/seviye/4/hooks' }}
      next={{ label: 'Güvenlik & İzinler', path: '/seviye/5/guvenlik' }}
    >
      <p>
        Claude Code, <code className="font-mono text-sm text-indigo-600 dark:text-gold-400">--print</code> ve{' '}
        <code className="font-mono text-sm text-indigo-600 dark:text-gold-400">--no-interactive</code> bayraklarıyla
        headless modda çalışır. Bu sayede GitHub Actions, GitLab CI veya herhangi bir
        pipeline'a entegre edebilirsiniz.
      </p>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Headless mod</h2>
      <CodeBlock lang="bash" code={`# Tek seferlik, etkileşimsiz çalıştırma
claude --print "Bu PR'daki değişiklikleri özetle"

# Pipe ile kullanım
git diff HEAD~1 | claude --print "Bu diff'te güvenlik açığı var mı?"

# Çıktıyı dosyaya yaz
claude --print "test kapsamını artır" > test-plan.md`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">GitHub Actions</h2>
      <p>PR açıldığında otomatik code review örneği:</p>
      <CodeBlock lang="yaml" code={`# .github/workflows/claude-review.yml
name: Claude Code Review

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  review:
    runs-on: ubuntu-latest
    permissions:
      pull-requests: write
      contents: read

    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Install Claude Code
        run: npm install -g @anthropic-ai/claude-code

      - name: Run Review
        env:
          ANTHROPIC_API_KEY: \${{ secrets.ANTHROPIC_API_KEY }}
        run: |
          DIFF=$(git diff origin/main...HEAD)
          REVIEW=$(echo "$DIFF" | claude --print \\
            "Bu kod değişikliklerini incele. Türkçe yaz. \\
             Şunlara odaklan: güvenlik açıkları, performans sorunları, \\
             test eksikliği. Maddeler halinde listele.")
          echo "$REVIEW" > review.txt

      - name: Post Comment
        uses: actions/github-script@v7
        with:
          script: |
            const fs = require('fs')
            const review = fs.readFileSync('review.txt', 'utf8')
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: '## 🤖 Claude Code Review\\n\\n' + review
            })`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">GitLab CI</h2>
      <CodeBlock lang="yaml" code={`# .gitlab-ci.yml
claude-review:
  stage: test
  image: node:20
  only:
    - merge_requests
  script:
    - npm install -g @anthropic-ai/claude-code
    - git diff origin/main...HEAD > diff.txt
    - |
      claude --print "$(cat diff.txt)
      Bu diff için kısa bir code review yaz." > review.txt
    - cat review.txt
  artifacts:
    paths:
      - review.txt
    expire_in: 1 week`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">İzin yönetimi (CI ortamı)</h2>
      <p>
        CI'da güvenlik için izinleri kısıtla. Sadece gerekli araçlara izin ver:
      </p>
      <CodeBlock lang="json" code={`// .claude/settings.json (repo içinde)
{
  "allowedTools": [
    "Read",
    "Grep",
    "Glob"
  ],
  "env": {
    "CLAUDE_MAX_TOKENS": "4096"
  }
}`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Faydalı bayraklar</h2>
      <div className="grid grid-cols-1 gap-3">
        {[
          { flag: '--print', desc: 'Headless mod. Yanıtı stdout\'a yazar, etkileşim olmaz.' },
          { flag: '--no-interactive', desc: 'Onay istemez, tüm işlemleri otomatik kabul eder.' },
          { flag: '--output-format json', desc: 'Çıktıyı JSON formatında verir, parse etmesi kolay.' },
          { flag: '--max-turns N', desc: 'Maksimum ajan döngüsü sayısını sınırla (varsayılan: 10).' },
          { flag: '--allowedTools "Read,Grep"', desc: 'Bu oturum için izinli araçları belirle.' },
        ].map(item => (
          <div key={item.flag} className="flex gap-3 rounded-lg border border-gray-200 dark:border-border-muted p-3">
            <code className="font-mono text-xs text-indigo-600 dark:text-gold-400 shrink-0 mt-0.5">{item.flag}</code>
            <p className="text-sm text-gray-600 dark:text-ink-muted">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/5 p-5 mt-6">
        <p className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 mb-2 uppercase tracking-widest">dikkat</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          CI/CD'de <code className="font-mono text-xs text-red-600 dark:text-red-400">ANTHROPIC_API_KEY</code>'i
          asla kod içine yazma. GitHub Secrets, GitLab CI Variables veya vault çözümleri kullan.
          Her pipeline çalışması API maliyeti doğurur — token limitlerini ayarla.
        </p>
      </div>
    </ContentPage>
  )
}
