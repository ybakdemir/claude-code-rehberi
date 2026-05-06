import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Hooks() {
  return (
    <ContentPage
      title="Hooks"
      readingTime={8}
      prev={{ label: 'Sub-Agents', path: '/seviye/3/sub-agents' }}
      next={{ label: 'CI/CD Entegrasyonu', path: '/seviye/4/cicd' }}
    >
      {/* Tuzak */}
      <div className="rounded-lg border border-red-200 dark:border-red-400/30 bg-red-50 dark:bg-red-900/10 px-4 py-3 flex gap-3 items-start">
        <span className="text-red-500 dark:text-red-400 text-base leading-none mt-0.5 shrink-0">⚠</span>
        <div>
          <span className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">Bu Seviyenin Tuzağı</span>
          <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">Doğru zamanda doğru araç seçemiyorsun, context hızla doluyor — hook'lar olmadan her işi manuel yapıyorsun.</p>
        </div>
      </div>

      <p>
        Hooks, Claude Code'un belirli olaylara tepki olarak otomatik shell komutları
        çalıştırmasını sağlar. Dosya kaydedildiğinde lint çalıştır, araç çağrısından önce
        onay iste, oturum bittiğinde log tut — bunların hepsi hook'larla mümkün.
      </p>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Hook türleri</h2>
      <div className="grid grid-cols-1 gap-3">
        {[
          { name: 'PreToolUse', desc: 'Araç çağrısından önce çalışır. Çıkış kodu 0 değilse araç iptal edilir.' },
          { name: 'PostToolUse', desc: 'Araç çağrısından sonra çalışır. Sonucu işle, log tut.' },
          { name: 'Notification', desc: 'Claude bir bildirim gönderdiğinde tetiklenir.' },
          { name: 'Stop', desc: 'Claude yanıt üretmeyi bitirdiğinde çalışır.' },
          { name: 'SubagentStop', desc: 'Bir alt ajan durduğunda tetiklenir.' },
        ].map(h => (
          <div key={h.name} className="rounded-lg border border-gray-200 dark:border-border-muted bg-gray-50 dark:bg-surface-2 p-4">
            <span className="font-mono text-sm font-semibold text-indigo-600 dark:text-gold-400">{h.name}</span>
            <p className="text-sm text-gray-600 dark:text-ink-muted mt-1">{h.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">settings.json yapısı</h2>
      <p>Hook'lar <code className="font-mono text-sm text-indigo-600 dark:text-gold-400">~/.claude/settings.json</code> dosyasında tanımlanır:</p>
      <CodeBlock lang="json" code={`{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npm run lint --silent"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Oturum bitti' >> ~/claude-sessions.log"
          }
        ]
      }
    ]
  }
}`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">matcher alanı</h2>
      <p>
        <code className="font-mono text-sm text-indigo-600 dark:text-gold-400">matcher</code>, hangi araç çağrısının hook'u tetikleyeceğini belirler.
        Boş bırakılırsa tüm araçlar eşleşir.
      </p>
      <CodeBlock lang="json" code={`// Sadece Bash araçlarını yakala
"matcher": "Bash"

// Write veya Edit araçlarını yakala
"matcher": "Write|Edit"

// Tüm araçları yakala (matcher yok)
`} />

      <h2 className="text-xl font-bold text-gray-900 dark:text-ink-bright mt-8 mb-3">Pratik örnekler</h2>

      <h3 className="text-base font-semibold text-gray-800 dark:text-ink-bright mt-5 mb-2">1. Otomatik test çalıştır</h3>
      <CodeBlock lang="json" code={`{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "npm test -- --passWithNoTests --silent 2>&1 | tail -5"
          }
        ]
      }
    ]
  }
}`} />

      <h3 className="text-base font-semibold text-gray-800 dark:text-ink-bright mt-5 mb-2">2. Tehlikeli komutlarda onay iste</h3>
      <CodeBlock lang="bash" code={`#!/bin/bash
# ~/.claude/hooks/confirm-destructive.sh
COMMAND="$1"

if echo "$COMMAND" | grep -qE "rm -rf|DROP TABLE|git reset --hard"; then
  echo "UYARI: Tehlikeli komut tespit edildi: $COMMAND"
  read -p "Devam etmek istiyor musunuz? (y/N) " -n 1 -r
  echo
  [[ $REPLY =~ ^[Yy]$ ]] || exit 1
fi`} />
      <CodeBlock lang="json" code={`{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/confirm-destructive.sh"
          }
        ]
      }
    ]
  }
}`} />

      <h3 className="text-base font-semibold text-gray-800 dark:text-ink-bright mt-5 mb-2">3. Bildirim gönder (macOS/Linux)</h3>
      <CodeBlock lang="json" code={`{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Claude hazır\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}`} />

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 bg-gold-50/50 dark:bg-gold-900/5 p-5 mt-6">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Hook komutları Claude'un çıktısını görmez — sadece çıkış koduna bakar.
          Hata ayıklamak için çıktıyı bir log dosyasına yönlendir:
          <code className="font-mono text-xs block mt-1 text-indigo-600 dark:text-gold-400">{"command >> ~/.claude/hook.log 2>&1"}</code>
        </p>
      </div>

      <Quiz
        question="PreToolUse hook'u hangi durumda Claude'un bir araç çağrısını iptal etmesine neden olur?"
        options={[
          { label: 'A', text: 'Hook komutu herhangi bir çıktı ürettiğinde' },
          { label: 'B', text: 'Hook komutu 0 dışında bir çıkış kodu döndürdüğünde' },
          { label: 'C', text: 'Hook komutu 5 saniyeden uzun sürdüğünde' },
          { label: 'D', text: 'matcher alanı boş bırakıldığında' },
        ]}
        correct="B"
        explanation="PreToolUse hook'unda çalıştırılan komut 0 dışında bir çıkış kodu (exit code) döndürürse Claude o araç çağrısını iptal eder. Bu sayede tehlikeli komutları ya da uygunsuz işlemleri engelleyebilirsin."
      />

      <PageNote />
    </ContentPage>
  )
}
