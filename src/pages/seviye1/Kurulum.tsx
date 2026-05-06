import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Kurulum() {
  return (
    <ContentPage
      title="Kurulum"
      readingTime={8}
      prev={{ label: 'Context vs Prompt', path: '/seviye/0/context-prompt' }}
      next={{ label: 'CLAUDE.md', path: '/seviye/1/claude-md' }}
    >
      {/* Tuzak */}
      <div className="rounded-lg border border-red-200 dark:border-red-400/30 bg-red-50 dark:bg-red-900/10 px-4 py-3 flex gap-3 items-start">
        <span className="text-red-500 dark:text-red-400 text-base leading-none mt-0.5 shrink-0">⚠</span>
        <div>
          <span className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">Bu Seviyenin Tuzağı</span>
          <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">CLAUDE.md oluşturdun ama bir daha güncellemedin — proje değişti, talimatlar eskidi.</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Gereksinimler</h2>
        <ul className="list-disc list-inside space-y-1.5 text-gray-700 dark:text-ink-muted">
          <li>Node.js LTS (18 veya üzeri) — npm ile birlikte gelir</li>
          <li>Anthropic hesabı — <span className="font-mono text-sm bg-gray-100 dark:bg-surface-2 px-1 rounded">claude.ai</span> üzerinden ücretsiz oluşturulur</li>
          <li>Terminal erişimi — PowerShell (Windows), Terminal (Mac/Linux)</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Adım 1 — Node.js Kur ve Doğrula</h2>
        <p>Node.js kurulu mu kontrol et. İkisi de çalışıyorsa 2. adıma geç.</p>
        <CodeBlock lang="bash" code={`node --version   # v20.x.x veya üzeri görmelisin
npm --version    # 10.x.x veya üzeri`} />
        <p>
          Kurulu değilse <strong>nodejs.org</strong> adresinden <em>LTS</em> sürümünü indir.
          "Current" sürümünü değil, LTS'i seç — daha kararlı.
        </p>
        <div className="bg-amber-50 dark:bg-gold-900/5 border border-amber-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-amber-700 dark:text-gold-300 space-y-1">
          <p className="font-semibold font-mono text-xs uppercase tracking-wider">Windows Kullanıcıları — Kritik Adım</p>
          <p>
            Node.js kurulumundan sonra VS Code ve tüm terminal pencerelerini kapat ve
            yeniden aç. PATH değişkeni yalnızca yeni açılan oturumlarda güncellenir.
            Açık kalan terminalde{' '}
            <code className="font-mono bg-amber-100 dark:bg-gold-900/20 px-1 rounded">node</code>{' '}
            komutu "bulunamadı" hatası vermeye devam eder.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Adım 2 — Claude Code'u Global Kur</h2>
        <CodeBlock lang="bash" code={`npm install -g @anthropic-ai/claude-code`} />
        <p>Kurulum tamamlandıktan sonra versiyon kontrolü yap:</p>
        <CodeBlock lang="bash" code={`claude --version
# claude 1.x.x (Claude Code, by Anthropic) çıktısını görmelisin`} />

        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-400/20 rounded-lg p-4 text-sm text-red-700 dark:text-red-300 space-y-3">
          <p className="font-semibold font-mono text-xs uppercase tracking-wider">Windows — PowerShell Execution Policy Hatası</p>
          <p>
            <code className="font-mono bg-red-100 dark:bg-red-900/20 px-1 rounded">claude</code>{' '}
            komutunu çalıştırınca şu hatayı alabilirsin:
          </p>
          <code className="block font-mono text-xs bg-red-100 dark:bg-red-900/20 p-2 rounded leading-relaxed">
            claude.ps1 cannot be loaded because running scripts is disabled on this system.
          </code>
          <p>Çözüm — PowerShell'i <strong>Yönetici olarak</strong> aç ve şunu çalıştır:</p>
          <CodeBlock lang="powershell" code={`Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
# "Evet" veya "Y" ile onayla`} />
          <p>
            Bu komut yalnızca mevcut kullanıcı için yerel scriptlerin çalışmasına izin verir,
            sistem genelinde güvenlik değişmez.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Adım 3 — Giriş Yap</h2>
        <p>
          Proje dizinine geç ve Claude Code'u başlat. İlk çalıştırmada Anthropic hesabınla
          giriş yapmana izin isteyen bir tarayıcı penceresi açılır.
        </p>
        <CodeBlock lang="bash" code={`cd /benim/projem
claude`} />
        <p>
          Tarayıcıda oturum açıldıktan sonra terminale dön — Claude Code hazır.
          Giriş bilgileri{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">~/.claude/</code>{' '}
          dizininde saklanır, her oturumda tekrar giriş yapmana gerek kalmaz.
        </p>
        <div className="bg-indigo-50 dark:bg-gold-900/10 border border-indigo-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-indigo-700 dark:text-gold-300">
          <strong>API Key ile alternatif giriş:</strong>
          <CodeBlock lang="bash" code={`export ANTHROPIC_API_KEY="sk-ant-..."
claude`} />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Yaygın 5 Hata ve Çözümleri</h2>
        <div className="space-y-3">
          {[
            {
              hata: 'command not found: claude',
              cozum: 'Node.js PATH güncellenmemiş. Terminali yeniden başlat. Hâlâ sorunsa: npm install -g @anthropic-ai/claude-code tekrar çalıştır.',
            },
            {
              hata: 'EACCES: permission denied (global install)',
              cozum: 'sudo npm install -g ... yapma. Bunun yerine: npm config set prefix ~/.npm-global ve PATH\'e ekle.',
            },
            {
              hata: 'Cannot find module ... (Node.js eski sürüm)',
              cozum: 'node --version ile kontrol et. 18 altındaysa nodejs.org\'dan LTS yükle.',
            },
            {
              hata: 'Authentication failed / login loop',
              cozum: 'rm -rf ~/.claude/auth.json ile auth cache\'i temizle, yeniden claude yaz.',
            },
            {
              hata: 'claude is not recognized (Windows cmd)',
              cozum: 'cmd yerine PowerShell kullan. Yoksa execution policy sorununu kontrol et.',
            },
          ].map(({ hata, cozum }) => (
            <div key={hata} className="rounded-lg border border-gray-200 dark:border-border-muted overflow-hidden">
              <div className="bg-red-50 dark:bg-red-900/10 px-4 py-2 border-b border-gray-200 dark:border-border-muted">
                <code className="text-xs font-mono text-red-600 dark:text-red-400">{hata}</code>
              </div>
              <div className="px-4 py-3 bg-white dark:bg-surface-1">
                <p className="text-sm text-gray-600 dark:text-ink-muted">{cozum}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Adım 4 — İlk Test</h2>
        <CodeBlock lang="bash" code={`# Proje dizininde:
claude

# İlk mesaj — kurulumu doğrula:
> Merhaba! Hangi modeli kullanıyorsun ve bu projenin
> dosya yapısını kısaca analiz eder misin?`} />
        <p>
          Claude projeyi tarayacak ve bir özet sunacak. Her şey çalışıyorsa
          bir sonraki adım: <strong>CLAUDE.md oluşturmak</strong>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">İlk Yapılandırma</h2>
        <p>Kurulumdan hemen sonra yapman gereken birkaç ayar:</p>
        <CodeBlock lang="bash" code={`# Oturum içinde ayarlar menüsünü aç
/config

# Tema seç (terminal rengi)
# Model seç (varsayılan Sonnet)
# Auto-compact eşiğini ayarla

# Güncelleme kontrolü
npm update -g @anthropic-ai/claude-code
claude --version`} />
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Claude Code sık güncelleme alır. Haftada bir güncelleme yapmayı alışkanlık edin —
          yeni model desteği ve bug fix'ler düzenli gelir.
        </p>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Claude Code'u her zaman proje kökünden başlat.{' '}
          <code className="font-mono bg-amber-100 dark:bg-gold-900/20 px-1 rounded">cd /projem && claude</code>{' '}
          — Claude hangi dosyaları okuyacağını, hangi komutları çalıştıracağını
          çalıştığın dizine göre belirler.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> Kurulum başarılı. Bu projenin yapısını incele:
> 1. Kullanılan teknoloji stack'i nedir?
> 2. Eksik veya önerilen geliştirici araçları var mı?
> 3. Benim için bir CLAUDE.md taslağı oluşturabilir misin?`} />
      </section>

      <Quiz
        question="Windows'ta npm install -g @anthropic-ai/claude-code başarıyla tamamlandı ama claude komutu 'cannot be loaded because running scripts is disabled' hatasını veriyor. Çözüm?"
        options={[
          { label: 'A', text: 'Claude Code\'u kaldırıp yeniden yükle' },
          { label: 'B', text: 'PowerShell\'i yönetici olarak aç, Set-ExecutionPolicy RemoteSigned -Scope CurrentUser çalıştır' },
          { label: 'C', text: 'Windows Defender\'ı devre dışı bırak' },
          { label: 'D', text: 'cmd.exe kullan, PowerShell\'den çalıştırma' },
          { label: 'E', text: 'Node.js\'i kaldırıp yeniden yükle' },
        ]}
        correct="B"
        explanation="Bu hata PowerShell'in script çalıştırma politikasından kaynaklanır. Set-ExecutionPolicy RemoteSigned -Scope CurrentUser yalnızca mevcut kullanıcı için yerel scriptlere izin verir — sistem genelinde güvenliği bozmaz. cmd.exe geçici çözüm olabilir ama kalıcı değil."
      />

      <PageNote />
    </ContentPage>
  )
}
