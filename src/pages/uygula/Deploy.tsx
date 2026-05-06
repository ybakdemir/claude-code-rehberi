import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import PageNote from '../../components/PageNote'

export default function Deploy() {
  return (
    <ContentPage
      title="Deploy — Vercel + GitHub"
      readingTime={6}
      prev={{ label: 'Canlıya Alma Kontrol Listesi', path: '/uygula/canli-kontrol' }}
      next={{ label: '.claudeignore', path: '/uygula/claudeignore' }}
    >
      <p>
        En hızlı production pipeline: GitHub'a push et, Vercel otomatik deploy etsin.
        Claude Code bu akışa mükemmel uyar — kod yazar, sen push edersin.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">GitHub → Vercel Otomatik Deploy</h2>
      <div className="space-y-2">
        {[
          { step: '1', title: 'Vercel hesabı aç', desc: 'vercel.com → GitHub ile giriş yap' },
          { step: '2', title: 'Repo bağla', desc: '"Add New Project" → GitHub repo seç → Import' },
          { step: '3', title: 'Env var\'ları gir', desc: 'Settings > Environment Variables → .env içeriğini ekle' },
          { step: '4', title: 'Deploy', desc: '"Deploy" butonuna bas — ilk deploy başlar' },
          { step: '5', title: 'Otomatik deploy aktif', desc: 'Artık her git push → Vercel otomatik deploy eder' },
        ].map(item => (
          <div key={item.step} className="flex gap-4 rounded-lg border border-gray-200 dark:border-border-muted p-4 bg-white dark:bg-surface-1">
            <span className="text-xs font-mono w-6 h-6 rounded-full bg-indigo-100 dark:bg-gold-900/30 text-indigo-700 dark:text-gold-400 flex items-center justify-center shrink-0 font-bold mt-0.5">
              {item.step}
            </span>
            <div>
              <span className="text-sm font-semibold text-gray-800 dark:text-ink-bright">{item.title} — </span>
              <span className="text-sm text-gray-600 dark:text-ink-muted">{item.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Deploy Akışı</h2>
      <CodeBlock lang="bash" code={`# Claude Code ile geliştir
claude "kullanıcı profil sayfasını tamamla"

# İncele ve commit et
git add -p
git commit -m "feat(user): profil sayfası tamamlandı"

# Push et → Vercel otomatik deploy başlar
git push origin main

# Vercel CLI ile lokal önizleme (opsiyonel)
npx vercel --prod`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Preview Deploy: Branch'e Göre Test</h2>
      <p>
        Vercel'in en güçlü özelliği: her branch için ayrı preview URL oluşturur.
        main dışındaki branch'lere push edince canlı ortamda test edebilirsin.
      </p>
      <CodeBlock lang="bash" code={`# Feature branch oluştur
git checkout -b feature/odeme-sistemi

# Claude ile geliştir
claude "Stripe ödeme entegrasyonu ekle"

# Commit et ve push et
git add -p && git commit -m "feat: stripe checkout"
git push origin feature/odeme-sistemi

# Vercel preview URL oluşturur (örn: myapp-feature-odeme.vercel.app)
# Production'a dokunmadan test edersin

# Test başarılıysa main'e merge et
git checkout main && git merge feature/odeme-sistemi
git push origin main   # → Production deploy tetiklenir`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Env Var'ları Vercel'e Ekle</h2>
      <p>
        .env dosyasındaki değişkenleri Vercel dashboard'dan girmek zahmetli olabilir.
        Claude Code bunu hızlandırır:
      </p>
      <CodeBlock lang="bash" code={`# .env dosyasındaki tüm değişkenleri Vercel CLI ile aktar
cat .env | grep -v '^#' | grep '=' | while IFS= read -r line; do
  key=$(echo "$line" | cut -d= -f1)
  value=$(echo "$line" | cut -d= -f2-)
  vercel env add "$key" production <<< "$value"
done

# Veya Vercel dashboard'dan manuel gir:
# Settings > Environment Variables > Add`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Claude Code ile Deploy Kontrolü</h2>
      <CodeBlock lang="bash" code={`# Deploy sonrası Claude ile durum kontrolü:
> Production'a deploy ettim: https://myapp.vercel.app
> Şu URL'leri kontrol et ve her birinin beklenen şekilde
> çalışıp çalışmadığını raporla:
> - /api/health → 200 dönmeli
> - /login → yönlendirme çalışmalı
> - /dashboard → auth gerektirmeli
> WebFetch aracını kullan.`} />

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5 mt-6">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          main branch = production. Feature branch'e push et, preview URL'de test et,
          sonra main'e merge et. Bu akış hem güvenli hem hızlıdır — Claude Code'un
          hızını, Vercel'in güvenliğiyle birleştirir.
        </p>
      </div>

      <PageNote />
    </ContentPage>
  )
}
