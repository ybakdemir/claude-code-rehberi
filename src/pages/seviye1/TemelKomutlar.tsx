import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function TemelKomutlar() {
  return (
    <ContentPage
      title="Temel Komutlar"
      readingTime={7}
      prev={{ label: 'CLAUDE.md', path: '/seviye/1/claude-md' }}
      next={{ label: 'Plan Mode', path: '/seviye/2/plan-mode' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code'u Başlatma Modları</h2>
        <CodeBlock lang="bash" code={`# İnteraktif mod — oturum aç, konuşmaya başla
claude

# Tek görev — sonucu al, çık
claude "package.json bağımlılıklarını analiz et"

# Pipe modu — CI/CD ve scriptlerde kullan
git diff | claude -p "bu değişiklikleri özetle"

# Son oturumu devam ettir
claude --continue

# Geçmiş oturumu seç
claude --resume

# Belirli model ile başlat
claude --model claude-haiku-4-5-20251001`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Session Yönetimi: /rename ve /resume</h2>
        <p>
          Uzun veya önemli oturumları isimlendirip sonra geri dönebilirsin.
          Özellikle paralel projelerde aynı anda birden fazla oturum yönetmek için kritik.
        </p>
        <CodeBlock lang="bash" code={`# Mevcut oturuma isim ver
/rename jwt-auth-refactor

# Sonraki gün geri dön
claude --resume
# → Listeden "jwt-auth-refactor" seç`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Slash Komutları</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden divide-y divide-gray-100 dark:divide-border-subtle">
          {[
            ['/help', 'Tüm komutları listele'],
            ['/clear', 'Konuşmayı sıfırla, yeni oturum başlat'],
            ['/compact', 'Context\'i özetle, yer aç — bağlamı korur'],
            ['/status', 'Model, token kullanımı, yapılandırma'],
            ['/cost', 'Bu oturumun toplam maliyetini göster'],
            ['/model', 'Oturum içinde model değiştir'],
            ['/review', 'Mevcut branch\'i code review yap'],
            ['/init', 'CLAUDE.md oluştur veya güncelle'],
            ['/config', 'Ayarlar menüsü'],
            ['/rename', 'Oturumu isimlendir'],
            ['/resume', 'Geçmiş oturumu seç ve devam et'],
            ['/mcp', 'Aktif MCP sunucularını listele'],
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
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">@dosya, @klasör ve #not Operatörleri</h2>
        <p>
          Promptun içinde dosya veya klasör referansı vermek için <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">@</code>{' '}
          kullan. Claude ilgili içeriği okuyarak yanıt verir.
        </p>
        <CodeBlock lang="bash" code={`# Dosyaya referans ver
> @src/auth/login.ts içindeki güvenlik açıklarını listele

# Klasöre referans ver
> @src/components/ klasöründeki bileşenleri belgele

# Not ekle (memory / not sistemi)
> #jwt-refactor için önemli: RS256 kullanıyoruz, HS256 değil`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">--dangerously-skip-permissions: Bypass Modu</h2>
        <p>
          Tüm onay adımlarını atlayarak Claude'un her işlemi otomatik yapmasına izin verir.
          CI/CD pipeline'larında veya izole ortamlarda kullanışlıdır — ama yanlış ellerde tehlikelidir.
        </p>
        <CodeBlock lang="bash" code={`# Tüm izin onaylarını atla
claude --dangerously-skip-permissions

# CI ortamında tipik kullanım (Docker container içinde)
claude --dangerously-skip-permissions -p "testleri çalıştır ve rapor ver"`} />
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-400/20 rounded-lg p-4 text-sm text-red-700 dark:text-red-300 space-y-2">
          <p className="font-semibold font-mono text-xs uppercase tracking-wider">Bypass Modu — Ne Zaman Kullanılmaz</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Production ortamında veya canlı veritabanına erişimi olan makinelerde</li>
            <li>Temiz bir Git branch'inde değilsen — geri alma şansın kalmaz</li>
            <li>Birden fazla projenin bulunduğu dizinde</li>
            <li>Güvenmediğin ya da incelemediğin prompt'larla birlikte</li>
          </ul>
          <p className="mt-2">
            <strong>Kural:</strong> Bypass modu yalnızca izole edilmiş, tek kullanımlık ortamlarda (Docker, sandbox VM) güvenlidir. Yerel makinende varsayılan olarak <em>hiçbir zaman</em> açık bırakma.
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Shift+Tab: Plan Mode</h2>
        <p>
          <kbd className="font-mono text-xs bg-gray-100 dark:bg-surface-2 border border-gray-200 dark:border-border-muted px-2 py-1 rounded">Shift + Tab</kbd>{' '}
          tuşuna basınca Claude <strong>Plan Mode</strong>'a girer. Bu modda Claude hiçbir
          dosyaya dokunmaz, hiçbir komut çalıştırmaz — sadece ne yapacağını planlar.
          Planı onayladıktan sonra normal moda dönüp uygulayabilirsin.
        </p>
        <CodeBlock lang="bash" code={`# Plan Mode'a girmek için Shift+Tab
# Veya prompt içinde:
> plan: auth sistemini tamamen yeniden yaz`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Thinking Mode vs Planning Mode</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-indigo-200 dark:border-gold-400/20 bg-indigo-50 dark:bg-gold-900/5 p-4 space-y-2">
            <p className="font-semibold text-indigo-700 dark:text-gold-400 text-sm font-mono">Thinking Mode</p>
            <ul className="text-sm text-indigo-600 dark:text-ink-muted space-y-1 list-disc list-inside">
              <li>Claude içsel akıl yürütme yapar</li>
              <li>"&lt;think&gt;" bloklarını görürsün</li>
              <li>Daha derin analiz, daha iyi sonuç</li>
              <li>Karmaşık bug veya mimari için</li>
              <li>Daha fazla token tüketir</li>
            </ul>
          </div>
          <div className="rounded-lg border border-gray-200 dark:border-border-muted bg-white dark:bg-surface-2 p-4 space-y-2">
            <p className="font-semibold text-gray-700 dark:text-ink-muted text-sm font-mono">Planning Mode</p>
            <ul className="text-sm text-gray-600 dark:text-ink-faint space-y-1 list-disc list-inside">
              <li>Adım adım plan listesi sunar</li>
              <li>Şeffaf, incelenebilir</li>
              <li>Onay mekanizması var</li>
              <li>Büyük değişiklikler için</li>
              <li>Daha az token, daha kontrollü</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Klavye Kısayolları</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden divide-y divide-gray-100 dark:divide-border-subtle">
          {[
            ['Ctrl + C', 'Yanıtı iptal et / işlemi durdur'],
            ['Ctrl + L', 'Ekranı temizle (geçmiş korunur)'],
            ['Shift + Tab', 'Plan Mode aç/kapat'],
            ['↑ / ↓', 'Komut geçmişinde gezin'],
            ['Shift + Enter', 'Çok satırlı girdi — yeni satır ekle'],
            ['Esc', 'Mevcut işlemi iptal et'],
          ].map(([key, desc]) => (
            <div key={key} className="flex items-center gap-4 px-4 py-3 bg-white dark:bg-surface-1">
              <kbd className="shrink-0 font-mono text-xs bg-gray-100 dark:bg-surface-2 border border-gray-200 dark:border-border-muted px-2 py-1 rounded text-gray-700 dark:text-ink-muted">
                {key}
              </kbd>
              <span className="text-sm text-gray-600 dark:text-ink-muted">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Büyük bir değişiklik yapmadan önce <kbd className="font-mono text-xs bg-amber-100 dark:bg-gold-900/20 px-1.5 py-0.5 rounded border border-amber-300 dark:border-gold-400/30">Shift+Tab</kbd>{' '}
          ile Plan Mode'a gir. Planı gözden geçir, gereksiz adımları çıkar, sonra onayla.
          Onaylamadan uygulamak büyük projelerde kontrolü kaybettirmenin en hızlı yolu.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> /status komutunu çalıştır.
> Mevcut oturumu "ilk-kurulum-testi" olarak /rename et.
> Ardından bu proje için bir sonraki mantıklı adımı öneriyor musun?`} />
      </section>

      <Quiz
        question="/compact ve /clear arasındaki temel fark nedir?"
        options={[
          { label: 'A', text: '/compact modeli değiştirir, /clear sadece ekranı temizler' },
          { label: 'B', text: '/compact bağlamı koruyarak yer açar, /clear her şeyi sıfırlar' },
          { label: 'C', text: '/compact sadece kod bloklarını siler, /clear tüm mesajları' },
          { label: 'D', text: 'Aralarında fark yok, aynı işlevi görürler' },
          { label: 'E', text: '/compact ücretli bir özellik, /clear ücretsiz' },
        ]}
        correct="B"
        explanation="/compact konuşmayı özetleyerek context'te yer açar ama önemli bilgileri korur — aynı göreve devam ederken kullanılır. /clear ise tüm konuşma geçmişini siler ve tamamen yeni bir oturum başlatır — farklı bir göreve geçerken kullanılır."
      />

      <PageNote />
    </ContentPage>
  )
}
