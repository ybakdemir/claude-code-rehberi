import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import PageNote from '../../components/PageNote'

export default function CanliKontrol() {
  return (
    <ContentPage
      title="Canlıya Alma Kontrol Listesi"
      readingTime={6}
      prev={{ label: 'Git Entegrasyonu', path: '/uygula/git-entegrasyonu' }}
      next={{ label: 'Deploy', path: '/uygula/deploy' }}
    >
      <p>
        Canlıya almak heyecan verici ama acele etmek maliyetli. Bu 4 maddelik kontrol listesi
        Claude Code ile geliştirdiğin her proje için geçerli — küçük feature'dan büyük
        refactor'a kadar.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-4">4 Maddelik Kontrol Listesi</h2>

      <div className="space-y-4">
        {/* 1. Güvenlik */}
        <div className="rounded-xl border border-red-200 dark:border-red-400/20 bg-white dark:bg-surface-1 overflow-hidden">
          <div className="px-4 py-3 bg-red-50 dark:bg-red-900/10 border-b border-red-200 dark:border-red-400/20 flex items-center gap-3">
            <span className="text-xs font-mono font-bold w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">1</span>
            <span className="text-sm font-semibold text-red-700 dark:text-red-400">Güvenlik Kontrolü</span>
          </div>
          <div className="px-4 py-4 space-y-3">
            <ul className="space-y-2 text-sm text-gray-700 dark:text-ink-muted">
              <li className="flex gap-2"><span className="text-red-400 shrink-0">□</span> API key veya secret koda gömülü değil</li>
              <li className="flex gap-2"><span className="text-red-400 shrink-0">□</span> .env dosyası .gitignore'da</li>
              <li className="flex gap-2"><span className="text-red-400 shrink-0">□</span> Kullanıcı girdileri sanitize ediliyor</li>
              <li className="flex gap-2"><span className="text-red-400 shrink-0">□</span> Auth kontrolleri tüm korumalı endpoint'lerde var</li>
            </ul>
            <CodeBlock lang="bash" code={`# Claude Code ile güvenlik taraması:
> Projeyi güvenlik açısından tara.
> Şunları kontrol et: hardcoded secret, SQL injection,
> XSS açıkları, auth bypass. Ciddiyet sırasına göre listele.`} />
          </div>
        </div>

        {/* 2. Test */}
        <div className="rounded-xl border border-amber-200 dark:border-amber-400/20 bg-white dark:bg-surface-1 overflow-hidden">
          <div className="px-4 py-3 bg-amber-50 dark:bg-amber-900/10 border-b border-amber-200 dark:border-amber-400/20 flex items-center gap-3">
            <span className="text-xs font-mono font-bold w-6 h-6 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">2</span>
            <span className="text-sm font-semibold text-amber-700 dark:text-amber-400">Test Kontrolü</span>
          </div>
          <div className="px-4 py-4 space-y-3">
            <ul className="space-y-2 text-sm text-gray-700 dark:text-ink-muted">
              <li className="flex gap-2"><span className="text-amber-400 shrink-0">□</span> Tüm testler geçiyor: <code className="font-mono text-xs bg-gray-100 dark:bg-surface-2 px-1 rounded">npm test</code></li>
              <li className="flex gap-2"><span className="text-amber-400 shrink-0">□</span> Kritik akışlar için en az 1 test var (login, ödeme, vb.)</li>
              <li className="flex gap-2"><span className="text-amber-400 shrink-0">□</span> Edge case'ler düşünülmüş (boş input, null değer, timeout)</li>
              <li className="flex gap-2"><span className="text-amber-400 shrink-0">□</span> Yeni özellik için en az 1 test yazıldı</li>
            </ul>
            <CodeBlock lang="bash" code={`# Test eksikliklerini Claude ile tespit et:
> Bu PR'da değiştirilen kod için test kapsamı yeterli mi?
> Test edilmemiş kritik yolları listele.`} />
          </div>
        </div>

        {/* 3. Env Vars */}
        <div className="rounded-xl border border-indigo-200 dark:border-gold-400/20 bg-white dark:bg-surface-1 overflow-hidden">
          <div className="px-4 py-3 bg-indigo-50 dark:bg-gold-900/10 border-b border-indigo-200 dark:border-gold-400/20 flex items-center gap-3">
            <span className="text-xs font-mono font-bold w-6 h-6 rounded-full bg-indigo-100 dark:bg-gold-900/30 text-indigo-600 dark:text-gold-400 flex items-center justify-center">3</span>
            <span className="text-sm font-semibold text-indigo-700 dark:text-gold-400">Ortam Değişkenleri (Env Vars)</span>
          </div>
          <div className="px-4 py-4 space-y-3">
            <ul className="space-y-2 text-sm text-gray-700 dark:text-ink-muted">
              <li className="flex gap-2"><span className="text-indigo-400 dark:text-gold-500 shrink-0">□</span> Tüm env var'lar production ortamında tanımlı</li>
              <li className="flex gap-2"><span className="text-indigo-400 dark:text-gold-500 shrink-0">□</span> <code className="font-mono text-xs bg-gray-100 dark:bg-surface-2 px-1 rounded">.env.example</code> güncel (yeni eklenen var'lar dahil)</li>
              <li className="flex gap-2"><span className="text-indigo-400 dark:text-gold-500 shrink-0">□</span> DB connection string production'ı işaret ediyor</li>
              <li className="flex gap-2"><span className="text-indigo-400 dark:text-gold-500 shrink-0">□</span> CORS ayarları production domain'i içeriyor</li>
            </ul>
            <CodeBlock lang="bash" code={`# .env.example otomatik oluştur:
> .env dosyasını incele ve tüm KEY'leri değerleri olmadan
> .env.example dosyasına yaz. Mevcut .env.example ile karşılaştır,
> eksik olan var'ları ekle.`} />
          </div>
        </div>

        {/* 4. Deploy */}
        <div className="rounded-xl border border-emerald-200 dark:border-emerald-400/20 bg-white dark:bg-surface-1 overflow-hidden">
          <div className="px-4 py-3 bg-emerald-50 dark:bg-emerald-900/10 border-b border-emerald-200 dark:border-emerald-400/20 flex items-center gap-3">
            <span className="text-xs font-mono font-bold w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">4</span>
            <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Son Kullanıcı Testi</span>
          </div>
          <div className="px-4 py-4">
            <ul className="space-y-2 text-sm text-gray-700 dark:text-ink-muted">
              <li className="flex gap-2"><span className="text-emerald-400 shrink-0">□</span> Golden path test edildi (en kritik kullanıcı akışı)</li>
              <li className="flex gap-2"><span className="text-emerald-400 shrink-0">□</span> Mobil görünüm kontrol edildi</li>
              <li className="flex gap-2"><span className="text-emerald-400 shrink-0">□</span> Hata mesajları kullanıcı dostu</li>
              <li className="flex gap-2"><span className="text-emerald-400 shrink-0">□</span> Yükleme durumları (loading state) var</li>
            </ul>
          </div>
        </div>
      </div>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Claude Code ile Hızlı Kontrol</h2>
      <p>Bu 4 kontrolü Claude Code'a tek seferde yaptırabilirsin:</p>
      <CodeBlock lang="bash" code={`> Projeyi canlıya almadan önce şu 4 kontrolü yap:
> 1. GÜVENLİK: Hardcoded secret, injection açığı var mı?
> 2. TEST: Kritik yollar test ediliyor mu? Eksik nerede?
> 3. ENV: .env.example güncel mi, yeni var'lar dahil mi?
> 4. KULLANICI: Ana kullanıcı akışında açıkça kırık bir şey var mı?
>
> Her kategori için GEÇTI / DİKKAT / ENGEL sonucu ver.`} />

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5 mt-6">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Canlıya almak için en kötü zaman: geç saatte, yorgunken, "hızlıca bir şey" düşüncesiyle.
          Bu 4 madde 15 dakika alır. Sonradan düzeltmek saatler alabilir.
        </p>
      </div>

      <PageNote />
    </ContentPage>
  )
}
