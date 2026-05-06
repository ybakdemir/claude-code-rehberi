import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function Ajansi() {
  return (
    <ContentPage
      title="AI Ajansı Modeli"
      readingTime={8}
      prev={{ label: 'Takım Kullanımı', path: '/seviye/5/takim' }}
      next={{ label: 'SaaS Modeli', path: '/para/saas' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Ajans Modeli Nedir?</h2>
        <p>
          Claude Code ile müşterilere yazılım hizmeti sunmak: proje bazlı ücret alır,
          teslimatı hızlandırmak için Claude'u kullanırsın. Müşteri son ürünü görür,
          araç seti arka planda kalır. Geleneksel freelance ile aynı model — fark,
          Claude sayesinde tek başına bir ekip kapasitesinde çalışabilirsin.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label: 'MVP Geliştirme', desc: '2-4 haftada lansmanı hazır ürün', icon: '🚀' },
            { label: 'Kod Denetimi', desc: 'Mevcut kodu incele, hataları raporla', icon: '🔍' },
            { label: 'Refactor & Hız', desc: 'Yavaş sistemi modernize et', icon: '⚡' },
          ].map(item => (
            <div key={item.label} className="rounded-lg border border-gray-200 dark:border-border-muted bg-white dark:bg-surface-1 p-4 space-y-1">
              <span className="text-2xl">{item.icon}</span>
              <p className="font-semibold text-sm text-gray-800 dark:text-ink-bright">{item.label}</p>
              <p className="text-xs text-gray-500 dark:text-ink-faint">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Fiyatlandırma Modelleri</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Model</th>
                <th className="text-left px-4 py-3 font-medium">Ne zaman?</th>
                <th className="text-left px-4 py-3 font-medium">Örnek fiyat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['Proje bazlı', 'Scope netti, teslimat tarihli', '$2.000–$15.000'],
                ['Saatlik', 'Keşif, danışmanlık, revizyon', '$80–$200/saat'],
                ['Retainer', 'Aylık sürekli destek', '$1.500–$5.000/ay'],
                ['Sonuç bazlı', 'Hata azalması, performans artışı', 'Baseline + %15–30'],
              ].map(([model, when, price]) => (
                <tr key={model} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 font-medium text-gray-800 dark:text-ink-bright text-sm">{model}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-ink-muted text-sm">{when}</td>
                  <td className="px-4 py-3 font-mono text-indigo-600 dark:text-gold-400 text-sm">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Ajans Workflow'u</h2>
        <CodeBlock lang="bash" code={`# 1. Müşteri repo'sunu al ve analiz et
git clone <müşteri-repo>
cd <proje>
claude

# 2. Önce keşif — ne var, ne eksik?
> Bu projenin teknik borcunu analiz et.
> Kritik güvenlik açıklarını, eski bağımlılıkları ve
> performans sorunlarını listele. Öncelik sırası ver.

# 3. Plan yap, müşteriyle paylaş
/plan
> Authentication katmanını JWT'ye taşı.
> Hangi dosyalar etkilenir, tahmini süre ne kadar?

# 4. Feature branch'te çalış
git checkout -b feat/auth-refactor
# ... Claude ile uygula ...
git add -p && git commit

# 5. Teslimat
git push origin feat/auth-refactor
# PR aç, müşteriye link gönder`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Müşteriye Söyleme, Göster</h2>
        <p>
          Müşteriler araç kullandığını bilmek istemez — sonucu ister. Teslimat hızın,
          kod kaliten ve raporlama titizliğin fiyatını belirler. Claude maliyet avantajı
          sağlar, ama bu avantajı marjına yansıt, fiyat rekabetine girme.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: '✓', color: 'emerald', text: 'Hızlı prototip → müşteri güveni kazanır' },
            { icon: '✓', color: 'emerald', text: 'Detaylı kod review raporu → premium izlenimi' },
            { icon: '✓', color: 'emerald', text: 'Test coverage artışı → somut metrik' },
            { icon: '✗', color: 'red', text: '"Claude yaptı zaten" demek — değer algısını düşürür' },
          ].map(item => (
            <div key={item.text} className={`rounded-lg border p-3 text-sm flex gap-2 ${
              item.color === 'emerald'
                ? 'border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-900/5 text-emerald-700 dark:text-emerald-400'
                : 'border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/5 text-red-600 dark:text-red-400'
            }`}>
              <span className="font-mono font-bold shrink-0">{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Ajans modelinde fiyat artışı = hız × kalite × güven. Claude hızı sağlar,
          kaliteyi senin standartların belirler, güveni ise referanslar ve şeffaf iletişim inşa eder.
          Araç avantajını marjına yansıt — fiyat kırmak için değil, daha az saatte aynı parayı kazanmak için kullan.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> Bu projeyi potansiyel bir müşteriye sunacağım.
> Teknik borcu, güvenlik açıklarını ve iyileştirme fırsatlarını
> öncelik sırasına göre listele. Her madde için tahmini efor ver.`} />
      </section>

      <Quiz
        question="Ajans modelinde proje bazlı fiyat mı, saatlik fiyat mı daha avantajlı?"
        options={[
          { label: 'A', text: 'Saatlik — her zaman daha adil, müşteri tam ne ödediğini bilir' },
          { label: 'B', text: 'Proje bazlı — Claude ile hız arttığında marjın da artar' },
          { label: 'C', text: 'Fark etmez — ikisi de aynı geliri üretir' },
          { label: 'D', text: 'Retainer — her zaman en istikrarlı model' },
          { label: 'E', text: 'Sonuç bazlı — risk yok, müşteri memnunsa ödeme yapar' },
        ]}
        correct="B"
        explanation="Proje bazlı fiyatta sabit bir ücret alırsın. Claude sayesinde aynı projeyi 3 haftada değil 1 haftada bitirirsen marjın üçe katlanır. Saatlik modelde ise hız arttıkça kazancın düşer — bu Claude'u kullanmanın avantajını ortadan kaldırır."
      />

      <PageNote />
    </ContentPage>
  )
}
