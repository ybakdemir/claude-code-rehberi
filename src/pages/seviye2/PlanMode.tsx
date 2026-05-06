import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function PlanMode() {
  return (
    <ContentPage
      title="Plan Mode"
      readingTime={8}
      prev={{ label: 'Temel Komutlar', path: '/seviye/1/temel-komutlar' }}
      next={{ label: 'Prompt Mühendisliği', path: '/seviye/2/prompt-muhendisligi' }}
    >
      {/* Tuzak */}
      <div className="rounded-lg border border-red-200 dark:border-red-400/30 bg-red-50 dark:bg-red-900/10 px-4 py-3 flex gap-3 items-start">
        <span className="text-red-500 dark:text-red-400 text-base leading-none mt-0.5 shrink-0">⚠</span>
        <div>
          <span className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">Bu Seviyenin Tuzağı</span>
          <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">İyi sohbet ediyorsun ama Claude hâlâ tahmin yürütüyor — kısıtlamaları ve beklenen çıktıyı açıkça yazmıyorsun.</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Plan Mode Nedir?</h2>
        <p>
          Plan Mode'da Claude Code <strong>hiçbir dosyaya dokunmaz, hiçbir komut çalıştırmaz</strong>.
          Sadece düşünür ve planlar. Büyük veya riskli değişikliklerden önce ne yapacağını
          görmek istediğinde kullanırsın.
        </p>
        <div className="bg-indigo-50 dark:bg-gold-900/10 border border-indigo-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-indigo-700 dark:text-gold-300">
          <strong>Kural:</strong> Emin olmadığın her büyük refactor'dan önce Plan Mode'a gir.
          Planı onayladıktan sonra normal moda dön ve uygulat.
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Plan Mode'a Girmek</h2>
        <p>Üç yol var:</p>
        <CodeBlock lang="bash" code={`# 1. Klavye kısayolu — oturum içinde Shift+Tab

# 2. Slash komutu
/plan

# 3. Promptun başına "plan" kelimesini ekle
> plan: auth sistemini JWT'ye taşı`} />
        <p>
          Plan Mode aktifken Claude yanıtının başında bunu belirtir ve araç çağrısı yapmaz.
          Normal moda dönmek için tekrar <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">/plan</code> yaz
          veya yeni bir mesaj gönder.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Plan / Act Döngüsü</h2>
        <p>
          Profesyonel Claude Code kullanımının temeli şu döngüdür:
        </p>
        <div className="grid grid-cols-1 gap-2">
          {[
            { step: '1', label: 'Planla', desc: 'Plan Mode\'da görevi tanımla. Claude ne yapacağını, hangi dosyaları etkileyeceğini listelesin.' },
            { step: '2', label: 'İncele', desc: 'Planı oku. Kapsamı daralt, gereksiz adımları çıkar, riskli olanları sorgula.' },
            { step: '3', label: 'Onayla', desc: 'Plan Mode\'dan çık. Şimdi Claude uygulamaya başlayabilir.' },
            { step: '4', label: 'İzle', desc: 'Claude çalışırken git diff\'e bak. İstenmeden büyüyen kapsam (scope creep) en sık bu aşamada olur.' },
            { step: '5', label: 'Commit', desc: 'git add -p ile seçerek ekle. Claude\'un yaptığı her değişikliği görmeden commit etme.' },
          ].map(item => (
            <div key={item.step} className="flex gap-4 rounded-lg border border-gray-200 dark:border-border-muted p-4 bg-white dark:bg-surface-1">
              <span className="text-xs font-mono w-6 h-6 rounded-full bg-indigo-100 dark:bg-gold-900/30 text-indigo-700 dark:text-gold-400 flex items-center justify-center shrink-0 font-bold mt-0.5">
                {item.step}
              </span>
              <div>
                <span className="text-sm font-semibold text-gray-800 dark:text-ink-bright">{item.label} — </span>
                <span className="text-sm text-gray-600 dark:text-ink-muted">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Gerçek Örnek: Modüler Refactor</h2>
        <CodeBlock lang="bash" code={`# 1. Plan Mode'a gir
/plan

# 2. Görevi tanımla
> Monolitik Express API'yi modüler yapıya ayır.
> routes/, controllers/, services/ klasörleri oluşturulsun.
> Her endpoint için ayrı dosya.

# Claude bir plan sunar — örneğin:
# Adım 1: Mevcut routes/index.ts'i analiz et (dosyaya dokunma)
# Adım 2: routes/auth.ts, routes/users.ts oluştur
# Adım 3: controllers/ klasörüne her route için controller taşı
# Adım 4: Mevcut testleri güncelle
# Adım 5: index.ts'i temizle

# 3. Planı daralt
> 4. ve 5. adımı şimdilik yapma.
> Sadece routes/ ve controllers/ ayrımını uygula.

# 4. Onayla ve normal moda dön
/plan   # Plan Mode kapanır

# 5. Uygulat
> Planı uygula`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Ne Zaman Plan Mode Kullanmalı?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { icon: '✓', color: 'emerald', text: 'Birden fazla dosyayı etkileyen refactor\'lar' },
            { icon: '✓', color: 'emerald', text: 'Yeni bir özellik mimarisini tasarlarken' },
            { icon: '✓', color: 'emerald', text: 'Silme veya taşıma içeren görevler' },
            { icon: '✓', color: 'emerald', text: 'DB migration veya schema değişiklikleri' },
            { icon: '✓', color: 'emerald', text: 'Tanımadığın kod tabanında büyük değişiklik' },
            { icon: '✗', color: 'red', text: 'Tek satır düzeltmeler' },
            { icon: '✗', color: 'red', text: 'Dosya okuma / analiz görevleri' },
            { icon: '✗', color: 'red', text: 'Test çalıştırma ve raporlama' },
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

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Auto-Accept Modu</h2>
        <p>
          Tam tersine, her değişikliği tek tek onaylamak yerine Claude'un otomatik devam
          etmesini istiyorsan:
        </p>
        <CodeBlock lang="bash" code={`# Shift + Tab ile auto-accept aç/kapat
# Veya başlatırken:
claude --dangerously-skip-permissions`} />
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-400/20 rounded-lg p-4 text-sm text-red-700 dark:text-red-300">
          <strong>Dikkat:</strong>{' '}
          <code className="font-mono bg-red-100 dark:bg-red-900/20 px-1 rounded">--dangerously-skip-permissions</code>{' '}
          tüm onay adımlarını atlar. Yalnızca temiz bir Git branch'inde ve ne yaptığından
          emin olduğunda kullan.
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Plan Mode vs Thinking Mode Karşılaştırması</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Özellik</th>
                <th className="text-left px-4 py-3 font-medium">Plan Mode</th>
                <th className="text-left px-4 py-3 font-medium">Thinking Mode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['Görünürlük', 'Şeffaf plan listesi', 'İçsel düşünce akışı'],
                ['Kontrol', 'Sen onaylarsın', 'Claude karar verir'],
                ['Token maliyet', 'Düşük', 'Yüksek'],
                ['En iyi kullanım', 'Büyük refactor', 'Karmaşık analiz'],
                ['Tetikleyici', 'Shift+Tab / /plan', 'Otomatik (karmaşık görevde)'],
              ].map(([feature, plan, think]) => (
                <tr key={feature} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 text-gray-700 dark:text-ink-muted font-medium">{feature}</td>
                  <td className="px-4 py-3 text-indigo-600 dark:text-gold-400 font-mono text-xs">{plan}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-ink-faint text-xs">{think}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Büyük değişiklik yapmadan önce Plan Mode'a gir. Plan = sözleşme: Claude'un yapacaklarını
          yazılı görürsün, istemediğin adımları çıkarırsın. Onaylamadan uygulamak
          scope creep'in garantili yolu.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> plan: Bu projedeki tüm console.log ifadelerini
> structured logger (winston veya pino) ile değiştir.
> Önce hangi dosyalar etkilenecek listele, sonra onayla.`} />
      </section>

      <Quiz
        question="Plan Mode'da Claude ne yapar?"
        options={[
          { label: 'A', text: 'Dosyaları okur ve değiştirir, ama commit etmez' },
          { label: 'B', text: 'Sadece düşünür ve planlar — hiçbir dosyaya dokunmaz, komut çalıştırmaz' },
          { label: 'C', text: 'Yalnızca test dosyalarını değiştirir, asıl kodu korur' },
          { label: 'D', text: 'Her değişiklikten önce onay ister' },
          { label: 'E', text: 'Thinking Mode ile aynıdır — içsel akıl yürütme yapar' },
        ]}
        correct="B"
        explanation="Plan Mode tam anlamıyla read-only'dir: dosya okur, analiz eder, plan listesi oluşturur ama hiçbir araç çağrısı yapmaz. Bu, kapsamı onaylamadan önce görmen için tasarlanmış güvenlik katmanıdır."
      />

      <PageNote />
    </ContentPage>
  )
}
