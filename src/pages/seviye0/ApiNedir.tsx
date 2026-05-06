import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function ApiNedir() {
  return (
    <ContentPage
      title="API nedir?"
      readingTime={7}
      next={{ label: 'Terminal & Git', path: '/seviye/0/terminal-git' }}
    >
      {/* Tuzak */}
      <div className="rounded-lg border border-red-200 dark:border-red-400/30 bg-red-50 dark:bg-red-900/10 px-4 py-3 flex gap-3 items-start">
        <span className="text-red-500 dark:text-red-400 text-base leading-none mt-0.5 shrink-0">⚠</span>
        <div>
          <span className="text-xs font-mono font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider">Bu Seviyenin Tuzağı</span>
          <p className="text-sm text-red-700 dark:text-red-300 mt-0.5">Claude'a komut verip bekliyorsun — ama doğru soruyu sormayı bilmek lazım.</p>
        </div>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Restoran Metaforu</h2>
        <p>
          API'yi anlamanın en kolay yolu bir restorana gitmektir. Sen müşterisin,{' '}
          <strong>garson API'dir</strong>, mutfak ise modeldir. Siparişini garsona verirsin
          (API isteği gönderirsin), garson mutfağa iletir (model çalışır), mutfak yemeği
          hazırlar ve garson sana getirir (yanıt döner). Mutfağın içinde ne olduğunu bilmene
          gerek yoktur — sadece menüyü (API dokümantasyonunu) anlamak yeterli.
        </p>
        <p>
          <strong>LLM (Large Language Model)</strong> mutfaktaki şeftir: milyarlarca parametre
          üzerinde eğitilmiş, metin üretmek için optimize edilmiş istatistiksel bir modeldir.
          Claude, GPT-4 ve Gemini birer LLM'dir.
        </p>
        <p>
          <strong>Claude Code</strong> ise özel eğitimli bir garson değil, doğrudan mutfakla
          konuşabilen, bulaşık yıkayan, malzeme sipariş edebilen, kısacası{' '}
          <strong>terminalde tam yetkili bir ajan</strong>dır.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code Ekosistemde Nerede?</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Araç</th>
                <th className="text-left px-4 py-3 font-medium">Tür</th>
                <th className="text-left px-4 py-3 font-medium">Ne yapar?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['claude.ai', 'Chat UI', 'Tarayıcıda sohbet, kod açıklama'],
                ['Claude API', 'REST API', 'Uygulamana model entegre et'],
                ['Claude Code', 'CLI Ajan', 'Terminalde dosya okur, komut çalıştırır, kod yazar'],
                ['Claude SDK', 'Kütüphane', 'Kendi ajanını TypeScript/Python ile inşa et'],
              ].map(([tool, type, desc]) => (
                <tr key={tool} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 font-mono text-sm text-indigo-600 dark:text-gold-400">{tool}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-ink-faint">{type}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-ink-muted">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Token Ekonomisi</h2>
        <p>
          LLM'ler kelimelerle değil <strong>token</strong>'larla çalışır. Token, bir kelimenin
          veya kelime parçasının sayısal temsilidir. "Claude" tek token, "mühendislik" ise
          Türkçe'de 3–4 token olabilir. Bu fark maliyeti ve hızı doğrudan etkiler.
        </p>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium">Model</th>
                <th className="text-left px-4 py-3 font-medium">En iyi kullanım</th>
                <th className="text-left px-4 py-3 font-medium">Ne zaman seç?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['Haiku 4.5', 'Keşif, basit görevler', 'Dosya okuma, arama, hızlı sorular — ucuz ve hızlı'],
                ['Sonnet 4.6', 'Genel geliştirme', 'Günlük kodlama görevleri — dengeli seçim'],
                ['Opus 4.7', 'Karmaşık mimari', 'Büyük refactor, zor bug, strateji kararları'],
              ].map(([model, best, when]) => (
                <tr key={model} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 font-mono text-sm text-indigo-600 dark:text-gold-400">{model}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-ink-muted font-medium">{best}</td>
                  <td className="px-4 py-3 text-gray-500 dark:text-ink-faint">{when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Claude Code varsayılan olarak Sonnet kullanır. Model seçmek için:{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded">/model</code>{' '}
          veya başlangıçta{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded">claude --model claude-haiku-4-5-20251001</code>.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Ajan Döngüsü: Kaputun Altında Ne Oluyor?</h2>
        <p>
          Claude Code'a bir görev verdiğinde, basit bir istek-yanıt değil, bir{' '}
          <strong>ajan döngüsü</strong> çalışır:
        </p>
        <ol className="list-decimal list-inside space-y-2 text-gray-700 dark:text-ink-muted">
          <li><strong>Düşün</strong> — görevi analiz et, gerekirse thinking mode'da derine in</li>
          <li><strong>Araç seç</strong> — dosya oku, bash çalıştır, web ara, kod yaz</li>
          <li><strong>Çalıştır</strong> — aracı çalıştır, sonucu al</li>
          <li><strong>Değerlendir</strong> — sonuç yeterliyse bitir, değilse tekrar dön</li>
        </ol>
        <p>
          Her döngü adımı token tüketir. Büyük görevlerde{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">/compact</code>{' '}
          ile context'i özetleyebilirsin.
        </p>
        <CodeBlock lang="bash" code={`# Gerçek dünya ajan döngüsü örneği
# Sen yazarsın:
> src/auth klasörünü incele ve güvenlik açıklarını raporla

# Claude şunu yapar (arka planda):
# 1. Glob: src/auth/**/* dosyalarını listele
# 2. Read: her dosyayı oku
# 3. Analyze: pattern'leri değerlendir
# 4. Think: güvenlik açığı var mı?
# 5. Report: bulguları özetle`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">API Key Güvenliği</h2>
        <p>
          Claude Code kendi kimlik doğrulamasını yönetir. Ama kendi uygulamalarında
          Claude API kullanacaksan API key güvenliği kritiktir.
        </p>
        <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-400/20 rounded-lg p-4 text-sm text-red-700 dark:text-red-300 space-y-2">
          <p className="font-semibold font-mono text-xs uppercase tracking-wider">API Key — Asla yapma:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Koda direkt yazma: <code className="font-mono bg-red-100 dark:bg-red-900/30 px-1 rounded">const key = "sk-ant-..."</code></li>
            <li>Git'e commit etme — GitHub botu saniyeler içinde bulur</li>
            <li>Frontend koduna koyma — tarayıcı DevTools'dan görünür</li>
            <li>Slack/Discord'da paylaşma</li>
          </ul>
        </div>
        <CodeBlock lang="bash" code={`# Doğru yöntem: ortam değişkeni
export ANTHROPIC_API_KEY="sk-ant-..."

# .env dosyası (asla Git'e ekleme!)
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env
echo ".env" >> .gitignore

# Kod içinde kullanım
import Anthropic from "@anthropic-ai/sdk";
const client = new Anthropic(); // key otomatik env'den okunur`} />
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Model seçimi = görev karmaşıklığı × bütçe dengesi. Keşif ve tekrarlayan görevler için
          Haiku, günlük kodlama için Sonnet, mimari karar ve zor debuglar için Opus.
          Aynı görevi her zaman Opus ile yapmak hem yavaş hem pahalıdır.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> Bu projenin bağımlılıklarını ve teknik stack'ini analiz et.
> Hangi Claude modeli (Haiku/Sonnet/Opus) hangi görev için
> uygun olur? Projeye özgü bir model seçim kılavuzu yaz.`} />
      </section>

      <Quiz
        question="Bir dosyanın içeriğini okuyup kısa bir özet çıkarman gerekiyor. Hangi Claude modeli en uygun?"
        options={[
          { label: 'A', text: 'Opus 4.7 — en güçlü model her zaman en iyisidir' },
          { label: 'B', text: 'Sonnet 4.6 — genel amaçlı, dengeli seçim' },
          { label: 'C', text: 'Haiku 4.5 — basit ve hızlı görev, ucuz model yeterli' },
          { label: 'D', text: 'Model fark etmez, hepsi aynı sonucu verir' },
          { label: 'E', text: 'Bu görev için API yerine claude.ai kullanılmalı' },
        ]}
        correct="C"
        explanation="Dosya okuma ve özet çıkarma basit, deterministik bir görevdir. Haiku bu tür görevler için optimize edilmiştir — hızlıdır ve düşük maliyetlidir. Opus'u karmaşık mimari kararlar veya derin analiz gerektiren işler için sakla."
      />

      <PageNote />
    </ContentPage>
  )
}
