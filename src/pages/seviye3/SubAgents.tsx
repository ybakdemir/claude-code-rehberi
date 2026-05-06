import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function SubAgents() {
  return (
    <ContentPage
      title="Sub-Agents"
      readingTime={9}
      prev={{ label: 'MCP', path: '/seviye/3/mcp' }}
      next={{ label: 'Hooks', path: '/seviye/4/hooks' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Sub-Agent Nedir?</h2>
        <p>
          Sub-agent, ana Claude oturumunun <strong>başka bir Claude oturumu başlatması</strong>
          demektir. Ana ajan karmaşık bir görevi parçalara böler, her parçayı ayrı bir
          sub-agent'a devreder ve sonuçları birleştirir.
        </p>
        <p>
          Bu mimari iki büyük avantaj sağlar: <strong>paralel çalışma</strong> (birden fazla
          sub-agent aynı anda çalışır) ve <strong>context izolasyonu</strong> (her sub-agent
          sadece kendi göreviyle ilgili bilgiyi taşır, ana context'i şişirmez).
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Tek Ajan vs Sub-Agent Mimarisi</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-gray-200 dark:border-border-muted bg-white dark:bg-surface-2 p-4 space-y-2">
            <p className="font-semibold text-gray-700 dark:text-ink-muted text-sm font-mono">tek ajan</p>
            <ul className="text-sm text-gray-600 dark:text-ink-faint space-y-1 list-disc list-inside">
              <li>Sıralı çalışır</li>
              <li>Tek context penceresi</li>
              <li>Bağlam kaybı riski yüksek</li>
              <li>Küçük ve orta görevler için yeterli</li>
            </ul>
          </div>
          <div className="rounded-lg border border-indigo-200 dark:border-gold-400/20 bg-indigo-50 dark:bg-gold-900/5 p-4 space-y-2">
            <p className="font-semibold text-indigo-700 dark:text-gold-400 text-sm font-mono">sub-agent mimarisi</p>
            <ul className="text-sm text-indigo-600 dark:text-ink-muted space-y-1 list-disc list-inside">
              <li>Paralel çalışır</li>
              <li>Her ajan kendi context'inde</li>
              <li>İzolasyon = daha az hata</li>
              <li>Büyük ve karmaşık görevler için</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Ne Zaman Kullanmalı?</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-ink-muted">
          <li>Bağımsız modülleri paralel geliştirirken</li>
          <li>Büyük kod tabanını analiz ederken (her modül ayrı agent)</li>
          <li>Farklı dosya kümelerini aynı anda refactor ederken</li>
          <li>Test yazma ve kod yazma görevlerini ayırmak istediğinde</li>
          <li>Context penceresi dolduğunda görevi alt parçalara bölmek için</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code SDK ile Sub-Agent</h2>
        <p>
          Claude Code SDK kullanarak Python veya TypeScript'te kendi sub-agent
          orkestrasyonunu yazabilirsin:
        </p>
        <CodeBlock lang="python" code={`import anthropic
import asyncio

client = anthropic.Anthropic()

async def run_subagent(task: str) -> str:
    """Belirli bir görevi çalıştıran sub-agent."""
    result = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=8096,
        messages=[{"role": "user", "content": task}],
    )
    return result.content[0].text

async def main():
    # Paralel sub-agent'lar başlat
    tasks = [
        run_subagent("src/auth/ klasörünü analiz et ve güvenlik açıklarını raporla"),
        run_subagent("src/api/ klasörü için birim testleri yaz"),
        run_subagent("src/db/ schema'yı belgele"),
    ]

    results = await asyncio.gather(*tasks)

    for i, result in enumerate(results):
        print(f"\\n--- Sub-agent {i+1} sonucu ---")
        print(result)

asyncio.run(main())`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Worktree ile İzolasyon</h2>
        <p>
          Sub-agent'lar farklı Git worktree'lerinde çalışabilir. Bu sayede her agent
          kendi branch'inde değişiklik yapar, birbirini etkilemez.
        </p>
        <CodeBlock lang="bash" code={`# Ana repoda birden fazla worktree oluştur
git worktree add ../myproject-auth feature/auth-refactor
git worktree add ../myproject-api feature/api-v2

# Her worktree'de ayrı claude oturumu başlat
cd ../myproject-auth && claude "auth'u JWT'ye taşı" &
cd ../myproject-api && claude "API'yi v2'ye yükselt" &

# Her ikisi paralel çalışır
wait

# Değişiklikleri incele
git -C ../myproject-auth diff main
git -C ../myproject-api diff main`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code'da /ultrareview</h2>
        <p>
          Claude Code'un yerleşik multi-agent sistemi olan{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">/ultrareview</code>{' '}
          komutu, mevcut branch'i birden fazla uzman agent'a paralel olarak inceletir ve
          kapsamlı bir code review raporu üretir.
        </p>
        <CodeBlock lang="bash" code={`# Mevcut branch için multi-agent review
/ultrareview

# Belirli bir GitHub PR için
/ultrareview 142`} />
        <div className="bg-indigo-50 dark:bg-gold-900/10 border border-indigo-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-indigo-700 dark:text-gold-300">
          <strong>Not:</strong> /ultrareview bulut tabanlı çalışır ve ek ücret gerektirebilir.
          Git deposu gereklidir. GitHub remote olmadan da lokal branch'i analiz edebilir.
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">İyi Bir Orkestrasyon Promptu</h2>
        <p>
          Sub-agent'lara verilen görev promptları özellikle net olmalıdır — ana ajan
          aralarında koordinasyon yapamaz.
        </p>
        <div className="rounded-lg border border-emerald-200 dark:border-emerald-400/20 bg-emerald-50 dark:bg-emerald-900/10 p-4 text-sm text-emerald-700 dark:text-emerald-300 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider">iyi bir sub-agent promptu içerir:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Çalışacağı dosya/klasör yolu (kesin path)</li>
            <li>Tam olarak ne yapması gerektiği (eylem odaklı)</li>
            <li>Ne yapmaması gerektiği (kapsam sınırı)</li>
            <li>Hangi formatta çıktı vermesi gerektiği</li>
          </ul>
        </div>
        <CodeBlock lang="python" code={`# Zayıf sub-agent görevi
task = "auth sistemini incele"

# Güçlü sub-agent görevi
task = """
src/auth/ klasörünü incele.
Şunları yap:
1. Tüm dosyaları listele
2. JWT token doğrulama mantığını bul
3. RS256 yerine HS256 kullanılan yerleri işaretle
4. Her bulgu için dosya yolu ve satır numarası ver

Yapma: dosyalara dokunma, sadece analiz et.
Çıktı formatı: madde madde liste, her item = "dosya:satır — sorun açıklaması"
"""`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Sub-Agent Maliyet Yönetimi</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Senaryo</th>
                <th className="text-left px-4 py-3 font-medium">Token Maliyeti</th>
                <th className="text-left px-4 py-3 font-medium">Tavsiye</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['3 paralel sub-agent', '3× tek agent', 'Bağımsız görevler için değer'],
                ['10 paralel sub-agent', '10× tek agent', 'Büyük projeler için zorunlu ise yap'],
                ['Sıralı sub-agent', '≈ tek agent', 'Bağımlı görevlerde kullan'],
              ].map(([scenario, cost, rec]) => (
                <tr key={scenario} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 text-gray-700 dark:text-ink-muted">{scenario}</td>
                  <td className="px-4 py-3 font-mono text-xs text-red-500 dark:text-red-400">{cost}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-ink-faint text-xs">{rec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Sub-agent'ları gerçekten bağımsız görevler için kullan. Birbirinin çıktısına bağımlı
          görevler sıralı çalışmalı. Her sub-agent promtu = kendi kendine yeterli mini CLAUDE.md:
          bağlam, hedef, kısıtlama, çıktı formatı.
        </p>
      </div>

      <Quiz
        question="Sub-agent mimarisinin en büyük avantajı nedir?"
        options={[
          { label: 'A', text: 'Daha az API maliyeti' },
          { label: 'B', text: 'Paralel çalışma ve context izolasyonu' },
          { label: 'C', text: 'Daha hızlı model yanıt süresi' },
          { label: 'D', text: 'Git entegrasyonu daha kolay' },
          { label: 'E', text: 'Daha az prompt yazmak gerekir' },
        ]}
        correct="B"
        explanation="Sub-agent mimarisinin iki temel avantajı: paralel çalışma (bağımsız görevler aynı anda ilerler, süre kısalır) ve context izolasyonu (her agent sadece kendi göreviyle ilgili bilgiyi taşır, büyük projelerde ana context'in şişmesini önler). Maliyet açısından daha pahalıdır ama verimlilik artışı bunu karşılar."
      />

      <PageNote />
    </ContentPage>
  )
}
