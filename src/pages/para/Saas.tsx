import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Saas() {
  return (
    <ContentPage
      title="SaaS Modeli"
      readingTime={9}
      prev={{ label: 'AI Ajansı Modeli', path: '/para/ajansi' }}
      next={{ label: 'Lansman Kontrol Listesi', path: '/para/lansman' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude ile SaaS İnşa Etmek</h2>
        <p>
          SaaS modeli: bir kez inşa et, defalarca sat. Claude Code bu süreçteki en büyük
          hızlandırıcıdır — fikir doğrulamasından MVP'ye, MVP'den üretime giden yolu
          dramatik şekilde kısaltır. Tek kişilik bir founder ekibinin çıktısı artık
          küçük bir geliştirici ekibine eşdeğer olabilir.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Fikir → MVP → Gelir Döngüsü</h2>
        <div className="grid grid-cols-1 gap-2">
          {[
            { step: '1', label: 'Fikir Doğrula', desc: 'Claude ile landing page yaz, 10 potansiyel müşteriyle konuş. Ödeme taahhüdü yoksa ilerleme.', time: '1-2 gün' },
            { step: '2', label: 'MVP İnşa Et', desc: 'Tek core feature. Authentication, payment, temel UI. Claude ile günler içinde.', time: '1-2 hafta' },
            { step: '3', label: 'İlk 10 Müşteri', desc: 'Ücretsiz veya indirimli. Geri bildirim al, ürünü şekillendir.', time: '2-4 hafta' },
            { step: '4', label: 'Ücretli Geçiş', desc: 'Stripe entegrasyonu, pricing sayfası. $29-99/ay fiyat dene.', time: '1 hafta' },
            { step: '5', label: 'Büyüt', desc: 'SEO, content, referral. Claude ile özellik ekle, churn azalt.', time: 'Sürekli' },
          ].map(item => (
            <div key={item.step} className="flex gap-4 rounded-lg border border-gray-200 dark:border-border-muted p-4 bg-white dark:bg-surface-1">
              <span className="text-xs font-mono w-6 h-6 rounded-full bg-indigo-100 dark:bg-gold-900/30 text-indigo-700 dark:text-gold-400 flex items-center justify-center shrink-0 font-bold mt-0.5">
                {item.step}
              </span>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-800 dark:text-ink-bright">{item.label}</span>
                  <span className="text-xs font-mono text-indigo-600 dark:text-gold-400">{item.time}</span>
                </div>
                <span className="text-sm text-gray-600 dark:text-ink-muted">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">MVP Stack Önerisi</h2>
        <CodeBlock lang="bash" code={`# Claude'un en iyi bildiği, hızlı MVP stack'i:

# Frontend
Next.js 15 + TypeScript + Tailwind CSS
# → Claude bu stack'i en iyi biliyor, döküman bolluğu yüksek

# Auth
Clerk veya NextAuth.js
# → Birkaç satır kod, tam özellikli auth

# Veritabanı
Supabase (PostgreSQL + realtime + storage)
# → Tek komutla schema deploy, Claude migration yazabilir

# Payment
Stripe + stripe-js
# → Webhook + subscription en yaygın pattern, Claude ezber biliyor

# Deploy
Vercel (frontend) + Railway (backend gerekirse)
# → git push = deploy, zero-config`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude ile Hızlanma Noktaları</h2>
        <div className="space-y-3">
          {[
            {
              baslik: 'Stripe Entegrasyonu',
              prompt: '> Stripe ile aylık subscription ($29/ay) ekle. Webhook handler yaz, kullanıcı durumunu veritabanına yansıt.',
            },
            {
              baslik: 'Email Bildirimleri',
              prompt: '> Resend ile welcome email ve password reset akışını kur. Şablonları React Email ile oluştur.',
            },
            {
              baslik: 'SEO & Meta Tags',
              prompt: '> Her sayfa için dynamic OG tags ekle. sitemap.xml ve robots.txt oluştur.',
            },
            {
              baslik: 'Analytics',
              prompt: '> PostHog ile kullanıcı davranışı takibi ekle. Kritik conversion event\'leri tanımla ve log\'la.',
            },
          ].map(item => (
            <div key={item.baslik} className="rounded-lg border border-gray-200 dark:border-border-muted overflow-hidden">
              <div className="bg-gray-50 dark:bg-surface-2 px-4 py-2 border-b border-gray-200 dark:border-border-muted">
                <span className="text-xs font-mono font-semibold text-gray-600 dark:text-ink-muted">{item.baslik}</span>
              </div>
              <div className="px-4 py-3 bg-white dark:bg-surface-1">
                <code className="text-xs font-mono text-indigo-600 dark:text-gold-400">{item.prompt}</code>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Churn'ü Azalt, MRR'yi Büyüt</h2>
        <CodeBlock lang="bash" code={`# Churn analizi
> Veritabanındaki kullanıcı aktivite loglarını analiz et.
> Son 30 günde giriş yapmayan ama iptal etmeyenleri bul.
> Onlara göndermek için re-engagement email şablonu yaz.

# Özellik önceliklendirme
> Bu ay gelen 47 kullanıcı geri bildirimini kategorize et.
> En sık şikayet edilen 3 problemi ve çözüm önerilerini listele.

# Pricing test
> Mevcut $29/ay planın yanına $79/ay "Pro" tier ekle.
> Özellik farkını belirle, pricing sayfası metnini yaz.`} />
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          MVP'yi 2 haftada bitir, 2 ayda değil. Claude ile tek kişilik founder'ın en büyük
          düşmanı mükemmeliyetçiliktir. Çalışan ama çirkin bir ürünü müşterilere göster —
          geri bildirim olmadan yaptığın her ek özellik potansiyel israftır.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> Bu Next.js projesine Stripe subscription eklemem gerekiyor.
> Aylık $29 ve $79 olmak üzere iki plan olacak.
> Webhook handler, kullanıcı plan durumu DB'ye kaydetme
> ve plan bazlı feature flag sistemi dahil tam entegrasyon yap.`} />
      </section>

      <Quiz
        question="Solo founder olarak SaaS MVP'yi ne kadar sürede piyasaya çıkarmalısın?"
        options={[
          { label: 'A', text: '6 ay — tüm özellikler eksiksiz olmalı, sonra lansman' },
          { label: 'B', text: '3 ay — iyi test edilmiş, stabil bir ürün gerekli' },
          { label: 'C', text: '2 hafta — tek core feature çalışıyorsa müşterilere göster' },
          { label: 'D', text: '1 gün — her şeyi Claude yapsın, sadece yayınla' },
          { label: 'E', text: 'Süre önemli değil — kalite her şeyden önce gelir' },
        ]}
        correct="C"
        explanation="2 haftalık MVP hedefi, fikirden müşteri geri bildirimine giden en kısa yoldur. Geri bildirim olmadan geliştirilen her özellik potansiyel israftır. Claude ile 2 haftada çalışan bir MVP kurmak artık gerçekçi — mükemmel ürün değil, öğrenen ürün inşa et."
      />

      <PageNote />
    </ContentPage>
  )
}
