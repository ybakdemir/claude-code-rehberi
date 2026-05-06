import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function ContextPrompt() {
  return (
    <ContentPage
      title="Context vs Prompt"
      readingTime={6}
      prev={{ label: 'Terminal & Git', path: '/seviye/0/terminal-git' }}
      next={{ label: 'Kurulum', path: '/seviye/1/kurulum' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Prompt mu, Context mi?</h2>
        <p>
          <strong>Prompt</strong> — şu an yazdığın mesaj. Tek bir talimat veya soru.
        </p>
        <p>
          <strong>Context</strong> — Claude'un o anda gördüğü her şey: tüm konuşma geçmişi,
          araç sonuçları, okunan dosyalar, sistem talimatları ve CLAUDE.md. Prompt, context'in
          sadece en son parçasıdır.
        </p>
        <p>
          Çoğu zaman "neden beni anlamıyor?" diye düşünürken asıl sorun şudur:
          context'te çelişkili veya eski bilgi var, Claude yeni promptu bunların üzerinden
          yorumluyor.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Kütüphane Metaforu</h2>
        <p>
          Context window'u bir çalışma masasına benzetebilirsin. Masa ne kadar büyükse
          o kadar çok kitap (bilgi) açık tutabilirsin. Claude Sonnet 4.6'nın masası
          <strong> 200.000 token</strong> — yaklaşık 150.000 kelime, yani 500 sayfalık
          bir kitap.
        </p>
        <p>
          Masa dolduğunda yeni kitap açmak için eski kitabı kapatmak zorundasın.
          Claude da bunu yapar: context dolduğunda en eski bilgiler kaybolur.
          Uzun oturumlarda "bunu az önce söylemiştim" hissi bundan kaynaklanır.
        </p>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">İçerik</th>
                <th className="text-left px-4 py-3 font-medium">Yaklaşık Token</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['1 İngilizce kelime', '~1.3 token'],
                ['1 Türkçe kelime', '~1.8–2.5 token'],
                ['1 kod satırı', '~5–15 token'],
                ['Küçük bir CLAUDE.md (100 satır)', '~800–1.500 token'],
                ['1.000 satır TypeScript', '~10.000–15.000 token'],
                ['Orta boy proje (10 dosya)', '~50.000–80.000 token'],
              ].map(([item, tokens]) => (
                <tr key={item} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 text-gray-700 dark:text-ink-muted">{item}</td>
                  <td className="px-4 py-3 font-mono text-indigo-600 dark:text-gold-400">{tokens}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">CLAUDE.md Her Oturumda Otomatik Yüklenir</h2>
        <p>
          Claude Code başlarken proje kökündeki CLAUDE.md'yi bulur ve context'e ekler.
          Bunu her seferinde "projem şöyle çalışıyor" diye açıklamak zorunda kalmamak
          için kullanırsın. Ama dikkat: CLAUDE.md ne kadar büyükse o kadar çok token yer
          kaplar — her oturumda bu maliyet tekrar ödenir.
        </p>
        <div className="bg-indigo-50 dark:bg-gold-900/10 border border-indigo-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-indigo-700 dark:text-gold-300">
          <strong>Pratik kural:</strong> CLAUDE.md'yi ≤ 200 satırda tut. Daha fazlası
          her oturumda gereksiz token tüketerek hem maliyeti artırır hem context'i şişirir.
          Büyük projeler için <code className="font-mono bg-indigo-100 dark:bg-gold-900/20 px-1 rounded">.claude/rules/*.md</code>{' '}
          ile parçalı yapı kullan.
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Context Doluluk Seviyeleri ve Auto-Compact</h2>
        <p>Claude Code context kullanımını sürekli izler. Şu eşiklerde davranış değişir:</p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-ink-muted">
          <li><strong>%70 doluluk</strong> — uyarı: "Context doluyor" mesajı görünür</li>
          <li><strong>%85 doluluk</strong> — Claude proaktif olarak özet önerir</li>
          <li><strong>%90+ doluluk</strong> — <strong>Auto-compact</strong> devreye girer: konuşma otomatik özetlenir</li>
        </ul>
        <p>Auto-compact politikasını CLAUDE.md'ye ekleyebilirsin:</p>
        <CodeBlock lang="markdown" code={`## Context Yönetimi
- Context %85'i geçince /compact komutunu öner
- Özet şunu içersin: tamamlanan görevler, açık kararlar,
  bir sonraki adım
- /clear'den önce kritik kararları CLAUDE.md'ye ekle`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">/compact vs /clear: Ne Zaman Hangisi?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-indigo-200 dark:border-gold-400/20 bg-indigo-50 dark:bg-gold-900/5 p-4 space-y-2">
            <p className="font-semibold text-indigo-700 dark:text-gold-400 text-sm font-mono">/compact</p>
            <ul className="text-sm text-indigo-600 dark:text-ink-muted space-y-1 list-disc list-inside">
              <li>Aynı göreve devam ediyorsun</li>
              <li>Bağlamı korumak istiyorsun</li>
              <li>Context dolmaya başladı</li>
              <li>Geçmişi kaybetmeden yer açmak istiyorsun</li>
            </ul>
          </div>
          <div className="rounded-lg border border-gray-200 dark:border-border-muted bg-white dark:bg-surface-2 p-4 space-y-2">
            <p className="font-semibold text-gray-700 dark:text-ink-muted text-sm font-mono">/clear</p>
            <ul className="text-sm text-gray-600 dark:text-ink-faint space-y-1 list-disc list-inside">
              <li>Yeni, bağımsız bir göreve geçiyorsun</li>
              <li>Önceki bağlamın işe yaramayacağını biliyorsun</li>
              <li>Temiz sayfa istiyorsun</li>
              <li>Claude yanlış yönde gitmeye başladı</li>
            </ul>
          </div>
        </div>
        <CodeBlock lang="bash" code={`# Context durumunu gör
/status

# Context'i özetle (bağlamı koru)
/compact

# Temizle ve yeniden başla
/clear`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Context'i Verimli Kullanmak</h2>
        <div className="space-y-2">
          {[
            { tip: '@dosya sözdizimi kullan', desc: 'Tüm proje yerine sadece ilgili dosyayı okut: @src/auth/login.ts' },
            { tip: 'Gereksiz açıklamayı kısalt', desc: 'Claude\'un zaten görebileceği kodu tekrar açıklamana gerek yok.' },
            { tip: 'Uzun çıktıları sınırla', desc: '"Kısa özet ver" veya "sadece değişen satırları göster" diyerek çıktı boyutunu kontrol et.' },
            { tip: 'Oturumları böl', desc: 'Auth, DB, Frontend gibi bağımsız konular için ayrı oturumlar aç.' },
          ].map(item => (
            <div key={item.tip} className="rounded-lg border border-gray-200 dark:border-border-muted p-3 flex gap-3">
              <span className="text-indigo-500 dark:text-gold-400 font-mono text-xs shrink-0 mt-0.5">→</span>
              <div>
                <span className="text-sm font-semibold text-gray-800 dark:text-ink-bright">{item.tip}: </span>
                <span className="text-sm text-gray-600 dark:text-ink-muted">{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Görev değiştiğinde <code className="font-mono bg-amber-100 dark:bg-gold-900/20 px-1 rounded">/clear</code> yap.
          Aynı görevde devam edip context doluyorsa{' '}
          <code className="font-mono bg-amber-100 dark:bg-gold-900/20 px-1 rounded">/compact</code> kullan.
          CLAUDE.md'yi ≤ 200 satırda tut — her oturumda bu maliyet tekrar ödenir.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> /status komutunu çalıştır ve mevcut context kullanımını göster.
> Context'in kaçta kaçının hangi kaynaklardan geldiğini
> analiz et. CLAUDE.md boyutunu optimize etmem gerekiyor mu?
> Önerin var mı?`} />
      </section>

      <Quiz
        question="Uzun bir oturum sırasında context %90'ı geçti. Aynı özellik üzerinde çalışmaya devam edeceksin. Ne yapmalısın?"
        options={[
          { label: 'A', text: '/clear — temiz sayfa en güvenli yol' },
          { label: 'B', text: 'Hiçbir şey — Claude otomatik halleder' },
          { label: 'C', text: '/compact — bağlamı koruyarak yer açar, aynı görevde devam edersin' },
          { label: 'D', text: 'Yeni bir terminal sekmesi aç ve claude\'u yeniden başlat' },
          { label: 'E', text: '/model ile Opus\'a geç — context penceresi daha büyük' },
        ]}
        correct="C"
        explanation="/compact konuşmayı özetleyerek context'te yer açar ama önemli bağlamı korur. Aynı göreve devam ettiğinden /clear kullanmak seni başa döndürür. Opus'un context penceresi farklı değil, tüm Claude modelleri 200K token destekler."
      />

      <PageNote />
    </ContentPage>
  )
}
