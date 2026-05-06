import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function GitEntegrasyonu() {
  return (
    <ContentPage
      title="Git Entegrasyonu"
      readingTime={7}
      next={{ label: 'Canlıya Alma Kontrol Listesi', path: '/uygula/canli-kontrol' }}
    >
      <p>
        Claude Code teoride güçlü, pratikte fark yaratan asıl şey Git ile olan entegrasyonu.
        Bu sayfada feature branch stratejisi, commit mesajı yazdırma ve kod inceleme
        iş akışını öğreneceksin.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Feature Branch Stratejisi</h2>
      <p>
        Altın kural: <strong>her özellik, her görev için ayrı branch</strong>. main branch'e
        doğrudan çalışma. Bir şeyler ters giderse tek komutla temiz slate'e dönersin.
      </p>
      <CodeBlock lang="bash" code={`# 1. Her yeni görev için branch aç
git checkout -b feature/kullanici-profil

# 2. Claude Code'u o branch'te başlat
claude

# 3. Görevi ver
> src/user/Profile.tsx bileşenini oluştur.
> Avatar upload + bio düzenleme içersin.

# 4. Claude çalışır, sen izlersin
git diff --stat

# 5. Değişiklikleri satır satır incele
git add -p

# 6. Commit et
git commit -m "feat(user): profil sayfası ve avatar upload"

# 7. Ters giderse branch'i sil, başa dön
git checkout main
git branch -D feature/kullanici-profil`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Claude'a Commit Mesajı Yazdır</h2>
      <p>
        Commit mesajı yazmak zaman alır ve çoğu zaman yetersiz olur. Claude Code bunu
        senin için yapabilir — hem hızlı hem tutarlı.
      </p>
      <CodeBlock lang="bash" code={`# Claude Code oturumu içinde:
> git add . yap ve şu değişiklikler için açıklayıcı bir
> Conventional Commits formatında commit mesajı yaz.
> feat/fix/refactor/docs/test tiplerini kullan.
> Türkçe yazma, İngilizce olsun.

# Claude yazar, sen onaylarsın:
# feat(auth): add JWT token refresh mechanism
#
# - Implement sliding session with 15min access token
# - Add refresh token rotation on each request
# - Store refresh tokens in httpOnly cookies`} />

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-4 mt-2">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-1 uppercase tracking-widest">ipucu</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          CLAUDE.md'ye commit formatını ekle:{' '}
          <code className="font-mono text-xs">Commit mesajları Conventional Commits formatında, İngilizce, max 72 karakter.</code>
          Claude her commit yazdığında bu kurala uyar.
        </p>
      </div>

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Kod İnceleme İş Akışı</h2>
      <p>
        En verimli kod inceleme: <strong>Claude ilk taramayı yapsın, sen son onayı ver.</strong>
        Claude mekanik hataları, güvenlik açıklarını ve kötü pratikleri çok hızlı bulur.
        Sen de mantık hatalarına ve iş kurallarına odaklanırsın.
      </p>
      <CodeBlock lang="bash" code={`# PR açmadan önce Claude'a incelet
> git diff main...HEAD içeriğini incele.
> Şunları kontrol et:
> 1. Güvenlik açıkları (injection, auth bypass)
> 2. Hata yakalanmayan edge case'ler
> 3. Test eksikliği olan kritik yollar
> 4. Performans sorunu yaratabilecek yerler
> Ciddi bulmak için kategori: BLOCKER / WARNING / NOTE

# Yerleşik /review komutu da kullanılabilir:
/review`} />

      <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright mt-8 mb-3">Hata Durumunda Geri Alma</h2>
      <p>
        Claude bir şeyi mahvettiyse paniklemene gerek yok — Git her şeyi saklıyor.
      </p>
      <CodeBlock lang="bash" code={`# Commit edilmemiş değişiklikleri geri al
git checkout .

# Son commit'i geri al (değişiklikler korunur)
git reset --soft HEAD~1

# Son commit'i komple sil (DİKKAT)
git reset --hard HEAD~1

# Belirli bir dosyayı eski haline döndür
git checkout HEAD -- src/auth/login.ts

# Hatalı branch'i sil, main'den yeniden başla
git checkout main
git pull origin main
git checkout -b feature/yeniden-deneme`} />

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5 mt-6">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Claude Code + Git = güvenli deney ortamı. Branch aç, Claude'u serbest bırak,
          <code className="font-mono text-xs mx-1">git add -p</code> ile incele, commit et.
          Ters giderse bir komutla sıfırla. Commit edilmemiş hiçbir şey kalıcı değildir.
        </p>
      </div>

      <Quiz
        question="Claude Code ile çalışırken bir değişiklik beklediğinden çok daha fazlasını etkiledi. Ne yaparsın?"
        options={[
          { label: 'A', text: 'Uygulamayı kapat ve yeniden aç' },
          { label: 'B', text: 'git checkout . ile commit edilmemiş değişiklikleri geri al' },
          { label: 'C', text: '/clear yaz ve Claude\'dan geri almasını iste' },
          { label: 'D', text: 'git push --force ile üzerine yaz' },
          { label: 'E', text: 'Dosyaları manuel olarak eski haline getir' },
        ]}
        correct="B"
        explanation="git checkout . komutu commit edilmemiş tüm değişiklikleri geri alır — tek komut, anında. Bu yüzden her Claude Code oturumunu temiz bir Git branch'te başlatmak kritiktir. Commit edilmemiş değişiklikler her zaman geri alınabilir."
      />

      <PageNote />
    </ContentPage>
  )
}
