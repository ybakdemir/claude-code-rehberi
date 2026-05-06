import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Lansman() {
  return (
    <ContentPage
      title="Lansman Kontrol Listesi"
      readingTime={7}
      prev={{ label: 'SaaS Modeli', path: '/para/saas' }}
      next={{ label: 'Git Entegrasyonu', path: '/uygula/git-entegrasyonu' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Yayına Almadan Önce</h2>
        <p>
          Claude ile hızlı geliştirdiğin her projede aynı risk: hız, kritik
          adımları atlatabilir. Bu kontrol listesi production'a her geçişte çalıştırman
          için tasarlandı — büyük veya küçük her lansmanın öncesinde.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Güvenlik Kontrolleri</h2>
        <div className="space-y-2">
          {[
            { done: false, item: 'API key\'ler .env\'de, .gitignore\'a ekli', risk: 'kritik' },
            { done: false, item: 'Rate limiting aktif — brute force koruması', risk: 'kritik' },
            { done: false, item: 'SQL injection / XSS koruması — input sanitize', risk: 'kritik' },
            { done: false, item: 'HTTPS zorunlu — HTTP → HTTPS redirect', risk: 'yüksek' },
            { done: false, item: 'Auth token\'lar güvenli saklanıyor (httpOnly cookie)', risk: 'yüksek' },
            { done: false, item: 'CORS whitelist yapılandırıldı', risk: 'orta' },
          ].map(({ item, risk }) => (
            <div key={item} className="flex items-center gap-3 rounded-lg border border-gray-200 dark:border-border-muted p-3 bg-white dark:bg-surface-1">
              <div className="w-4 h-4 rounded border-2 border-gray-300 dark:border-border-muted shrink-0" />
              <span className="flex-1 text-sm text-gray-700 dark:text-ink-muted">{item}</span>
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                risk === 'kritik' ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400' :
                risk === 'yüksek' ? 'bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' :
                'bg-gray-100 dark:bg-surface-2 text-gray-500 dark:text-ink-faint'
              }`}>{risk}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Performans & Güvenilirlik</h2>
        <div className="space-y-2">
          {[
            { item: 'DB index\'leri oluşturuldu — yavaş sorgular test edildi', risk: 'yüksek' },
            { item: 'Error boundary / 500 sayfası var', risk: 'yüksek' },
            { item: 'Loading state\'ler eksiksiz — kullanıcı ne olduğunu biliyor', risk: 'orta' },
            { item: 'Mobil görünüm test edildi', risk: 'orta' },
            { item: 'Lighthouse skoru ≥80 (Performance & Accessibility)', risk: 'orta' },
          ].map(({ item, risk }) => (
            <div key={item} className="flex items-center gap-3 rounded-lg border border-gray-200 dark:border-border-muted p-3 bg-white dark:bg-surface-1">
              <div className="w-4 h-4 rounded border-2 border-gray-300 dark:border-border-muted shrink-0" />
              <span className="flex-1 text-sm text-gray-700 dark:text-ink-muted">{item}</span>
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                risk === 'yüksek' ? 'bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400' :
                'bg-gray-100 dark:bg-surface-2 text-gray-500 dark:text-ink-faint'
              }`}>{risk}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude ile Lansman Denetimi</h2>
        <CodeBlock lang="bash" code={`# Güvenlik taraması
> Bu projedeki tüm environment variable kullanımlarını tara.
> Hardcoded secret, API key veya şifre var mı? Listele.

# Hata yönetimi denetimi
> Tüm API endpoint'lerini kontrol et.
> Try-catch eksik olan, hata loglamayan veya
> kullanıcıya ham hata gösteren yerleri bul.

# Performans analizi
> Veritabanı sorgularını analiz et.
> N+1 problemi, index eksikliği veya
> gereksiz büyük veri çeken sorgular var mı?

# Erişilebilirlik
> Tüm form elemanlarında label var mı?
> Keyboard navigation çalışıyor mu?
> Kontrast oranları WCAG AA standartını karşılıyor mu?`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Lansman Sonrası İzleme</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { title: 'Error Tracking', desc: 'Sentry veya Highlight.io — production hatalarını gerçek zamanlı gör', color: 'indigo' },
            { title: 'Uptime Monitor', desc: 'UptimeRobot (ücretsiz) — site çöktüğünde anında SMS/email', color: 'indigo' },
            { title: 'Analytics', desc: 'PostHog veya Plausible — kullanıcı davranışını anla, GDPR uyumlu', color: 'indigo' },
            { title: 'Log Aggregation', desc: 'Vercel Logs veya Logtail — hata ayıklama için erişilebilir log', color: 'indigo' },
          ].map(item => (
            <div key={item.title} className="rounded-lg border border-indigo-200 dark:border-gold-400/20 bg-indigo-50 dark:bg-gold-900/5 p-4 space-y-1">
              <p className="font-semibold text-sm text-indigo-700 dark:text-gold-400">{item.title}</p>
              <p className="text-xs text-indigo-600 dark:text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Lansmandan önce Claude'a bir güvenlik ve kalite denetimi yaptır. "Bu kodu
          production'a almadan önce gözden geçir, kritik sorunları listele" — bu tek prompt
          seni saatler sürecek debug'dan kurtarabilir.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> Bu projeyi production'a almadan önce kapsamlı bir
> güvenlik ve kalite denetimi yap.
> Kritik, yüksek ve orta öncelikli sorunları ayrı listele.
> Her sorun için somut çözüm önerisi ver.`} />
      </section>

      <Quiz
        question="Production lansmanı öncesi en kritik güvenlik kontrolü hangisidir?"
        options={[
          { label: 'A', text: 'Lighthouse skoru 100 olmalı' },
          { label: 'B', text: 'API key\'lerin .env\'de ve .gitignore\'da olduğunu doğrula' },
          { label: 'C', text: 'Tüm yorumlar koddan temizlenmeli' },
          { label: 'D', text: 'CSS animasyonları optimize edilmeli' },
          { label: 'E', text: 'TypeScript hataları sıfıra indirilmeli' },
        ]}
        correct="B"
        explanation="API key'lerin Git'e commit edilmesi, production'da en sık karşılaşılan ve en yıkıcı güvenlik açığıdır. GitHub botu saniyeler içinde açık key'leri tarar. .env dosyasının .gitignore'da olduğunu doğrulamak lansman öncesi yapılacak ilk kontrol olmalıdır."
      />

      <PageNote />
    </ContentPage>
  )
}
