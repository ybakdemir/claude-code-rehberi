import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function PromptMuhendisligi() {
  return (
    <ContentPage
      title="Prompt Mühendisliği"
      readingTime={9}
      prev={{ label: 'Plan Mode', path: '/seviye/2/plan-mode' }}
      next={{ label: 'Skills', path: '/seviye/2/skills' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code'a Özel Promptlama</h2>
        <p>
          Claude Code bir sohbet botu değil, <strong>ajan</strong>. Promptlarını ona göre
          yapılandırmalısın: hedef net, kısıtlamalar açık, bağlam eksiksiz.
          Belirsiz promptlar gereksiz gidiş-geliş ve token israfı demek.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">1. Dosya Yolu Ver</h2>
        <p>
          "Şu fonksiyonu düzelt" yerine tam yol ver. Claude dosyayı aramak için ekstra
          araç çağrısı yapmak zorunda kalmaz.
        </p>
        <div className="space-y-3">
          <div className="rounded-lg border border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/10 p-4">
            <p className="text-xs font-mono font-semibold text-red-500 dark:text-red-400 mb-2 uppercase tracking-wider">zayıf</p>
            <code className="text-sm text-red-700 dark:text-red-300 font-mono">"login fonksiyonunu düzelt"</code>
          </div>
          <div className="rounded-lg border border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-900/10 p-4">
            <p className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 mb-2 uppercase tracking-wider">güçlü</p>
            <code className="text-sm text-emerald-700 dark:text-emerald-300 font-mono">
              "src/auth/login.ts:45 — handleLogin fonksiyonu yanlış şifrede 500 dönüyor, 401 olmalı"
            </code>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">2. Kısıtlamaları Açıkça Yaz</h2>
        <p>
          Claude neyi <em>yapmaması</em> gerektiğini bilmeden kapsamı kendisi belirler
          ve genellikle fazla değiştirir.
        </p>
        <CodeBlock lang="bash" code={`> Kullanıcı modelini güncelle.
> SADECE email alanını ekle, diğer alanları değiştirme.
> Migration dosyası oluşturma, ben manuel yapacağım.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">3. Beklenen Çıktıyı Tanımla</h2>
        <p>Ne elde etmek istediğini somutlaştır: test mi, kod mu, açıklama mı?</p>
        <CodeBlock lang="bash" code={`# Belirsiz
> utils.ts'i belgele

# Net
> src/utils.ts içindeki her exported fonksiyon için
> JSDoc yorumu yaz. Parametre tipleri ve dönüş değeri
> dahil edilsin. Mevcut kodu değiştirme.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">4. Bağlam Ekle</h2>
        <p>Claude neyi bilmesi gerektiğini bilemez. Önemli bağlamı sen ver.</p>
        <CodeBlock lang="bash" code={`> Bu proje Next.js 14 App Router kullanıyor (Pages Router değil).
> Veritabanı Prisma + PostgreSQL.
> Auth için NextAuth.js v5 beta kullanıyoruz.
>
> Şimdi: kullanıcı profil sayfasına avatar yükleme ekle.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">5. Adım Adım Böl</h2>
        <p>Büyük görevleri tek promptta verme. Parçala, her parçayı onayla.</p>
        <div className="space-y-2">
          {[
            { label: 'Zayıf', color: 'red', text: '"Tüm auth sistemini yeniden yaz"' },
            { label: 'Güçlü', color: 'emerald', text: '"1. Önce mevcut auth akışını analiz et ve özet sun\n2. [onay]\n3. Sadece JWT middleware\'i yaz\n4. [onay]\n5. Testleri güncelle"' },
          ].map(item => (
            <div key={item.label} className={`rounded-lg border p-4 ${item.color === 'red' ? 'border-red-200 dark:border-red-400/20 bg-red-50 dark:bg-red-900/10' : 'border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-900/10'}`}>
              <p className={`text-xs font-mono font-semibold mb-2 uppercase tracking-wider ${item.color === 'red' ? 'text-red-500 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>{item.label}</p>
              <pre className={`text-sm font-mono whitespace-pre-wrap ${item.color === 'red' ? 'text-red-700 dark:text-red-300' : 'text-emerald-700 dark:text-emerald-300'}`}>{item.text}</pre>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">6. Hata Mesajlarını Yapıştır</h2>
        <p>
          Hata ayıklarken hata mesajını kopyala ve yapıştır. Açıklamak yerine doğrudan göster.
        </p>
        <CodeBlock lang="bash" code={`> npm test çalıştırdım, şu hataları aldım:

  FAIL src/auth/login.test.ts
  ● handleLogin › yanlış şifre → 401 dönmeli
    Expected: 401
    Received: 500

> Hatanın kaynağını bul ve düzelt.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">7. "Önce Oku, Sonra Yaz" Prensibi</h2>
        <p>
          Claude'un yazmadan önce anlamasını sağla. Analiz + onay + uygula akışı
          hem daha az hata hem daha az geri alma demektir.
        </p>
        <CodeBlock lang="bash" code={`# Kötü: Direkt yaz
> src/api/ klasörüne rate limiting ekle

# İyi: Önce anla, sonra uygula
> src/api/ klasörünü incele. Mevcut middleware yapısını anlat.
> Rate limiting nereye eklenecek? [onay bekle]
> Şimdi ekle — express-rate-limit kullan.`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">CLAUDE.md ile Kalıcı Talimatlar</h2>
        <p>
          Her oturumda tekrar yazmak istemediğin kuralları CLAUDE.md'ye ekle.
          Claude her başlangıçta bunları okur.
        </p>
        <CodeBlock lang="markdown" code={`## Kodlama Standartlarım
- TypeScript strict mode, any yasak
- Her yeni fonksiyon için birim testi yaz
- Console.log yerine structured logger kullan
- PR'dan önce prettier çalıştır

## Tercihlerim
- Açıklama istemeden direkt yap, sonra özetle
- Yorum satırı yazma, kod kendini açıklamalı
- Türkçe commit mesajı yazma`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Prompt Kalıpları Hızlı Referans</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Senaryo</th>
                <th className="text-left px-4 py-3 font-medium">Kalıp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['Bug düzeltme', '@dosya:satır — [hata açıklaması]. Sadece bu hatayı düzelt.'],
                ['Yeni özellik', 'Stack: [teknoloji]. Şunu ekle: [özellik]. Kısıt: [ne yapma].'],
                ['Refactor', 'plan: [hedef] — önce analiz et, onay bekle, sonra uygula.'],
                ['Test yazma', '[dosya] için birim testleri yaz. Framework: [vitest/jest]. Mock kullanma.'],
                ['Belgeleme', 'JSDoc ekle: [dosya]. Mevcut kodu değiştirme.'],
              ].map(([scenario, pattern]) => (
                <tr key={scenario} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 text-gray-700 dark:text-ink-muted font-medium whitespace-nowrap">{scenario}</td>
                  <td className="px-4 py-3 font-mono text-xs text-indigo-600 dark:text-gold-400">{pattern}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          İyi bir prompt şunu içerir: <strong>ne</strong> istiyorsun, <strong>nerede</strong> (dosya yolu),
          <strong>ne yapma</strong> (kısıtlamalar), <strong>nasıl</strong> çıktı istiyorsun.
          Bunlardan birini atlarsın, Claude varsayımlar yapar — ve varsayımlar her zaman maliyetlidir.
        </p>
      </div>

      <Quiz
        question="Hangi prompt Claude'dan en iyi sonucu alır?"
        options={[
          { label: 'A', text: '"Auth sistemini düzelt"' },
          { label: 'B', text: '"src/auth/login.ts\'deki handleLogin fonksiyonu yanlış şifrede 500 dönüyor, 401 olmalı. Sadece bu satırı düzelt, test dosyasına dokunma."' },
          { label: 'C', text: '"Lütfen auth sistemimizi incele ve gerekli düzeltmeleri yap"' },
          { label: 'D', text: '"Auth düzelt, hızlı yap"' },
          { label: 'E', text: '"Kodumda bir sorun var, bak bakalım"' },
        ]}
        correct="B"
        explanation="İyi bir prompt: dosya yolu ve satır numarası (nerede), beklenen davranış vs gerçek davranış (ne), kapsam sınırı (test dosyasına dokunma). Bu üçü bir arada Claude'un gereksiz araç çağrısı yapmadan doğrudan hedefe gitmesini sağlar."
      />

      <PageNote />
    </ContentPage>
  )
}
