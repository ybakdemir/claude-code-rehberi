import ContentPage from '../../components/ContentPage'
import CodeBlock from '../../components/CodeBlock'
import Quiz from '../../components/Quiz'
import PageNote from '../../components/PageNote'

export default function TerminalGit() {
  return (
    <ContentPage
      title="Terminal & Git"
      readingTime={8}
      prev={{ label: 'API nedir?', path: '/seviye/0/api-nedir' }}
      next={{ label: 'Context vs Prompt', path: '/seviye/0/context-prompt' }}
    >
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Neden Terminal?</h2>
        <p>
          Claude Code bir GUI uygulaması değil, terminalde yaşayan bir ajandır. Terminali
          bilmeden Claude Code'dan tam verim almak mümkün değil — her araç çağrısının
          arkasında bir shell komutu var. Neyse ki günlük işler için 10 komut yeterli.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">10 Temel Terminal Komutu</h2>
        <div className="rounded-xl border border-gray-200 dark:border-border-muted overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-surface-2 text-gray-500 dark:text-ink-faint">
              <tr>
                <th className="text-left px-4 py-3 font-medium w-44">Komut</th>
                <th className="text-left px-4 py-3 font-medium">Ne yapar?</th>
                <th className="text-left px-4 py-3 font-medium">Ne zaman?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-border-subtle">
              {[
                ['pwd', 'Bulunduğun dizini göster', 'Kaybolduğunda'],
                ['ls -la', 'Tüm dosyaları listele (gizliler dahil)', 'Dizin içeriğini görmek için'],
                ['cd <klasör>', 'Dizin değiştir', 'Proje dizinine geçmek için'],
                ['mkdir -p <yol>', 'İç içe klasör oluştur', 'Yeni modül yapısı kurarken'],
                ['cat <dosya>', 'Dosyayı ekrana bas', 'Kısa dosyaları okumak için'],
                ['cp -r <kaynak> <hedef>', 'Klasörü kopyala', 'Yedek almak için'],
                ['mv <kaynak> <hedef>', 'Taşı / yeniden adlandır', 'Dosya reorganize ederken'],
                ['rm -rf <yol>', 'Klasörü sil (GERİ ALINAMAZ)', 'Dikkatli kullan!'],
                ['grep -r "kelime" .', 'Dizinde metin ara', 'Kod içinde sembol bulmak için'],
                ['which <komut>', 'Komutun tam yolunu bul', 'Kurulu mu kontrol ederken'],
              ].map(([cmd, desc, when]) => (
                <tr key={cmd} className="bg-white dark:bg-surface-1">
                  <td className="px-4 py-3 font-mono text-xs text-indigo-600 dark:text-gold-400 whitespace-nowrap">{cmd}</td>
                  <td className="px-4 py-3 text-gray-700 dark:text-ink-muted">{desc}</td>
                  <td className="px-4 py-3 text-gray-400 dark:text-ink-faint text-xs">{when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Git = "Ctrl+Z'nin Süper Versiyonu"</h2>
        <p>
          Ctrl+Z son işlemi geri alır. Git ise <strong>tüm projenin geçmişini</strong> saklar,
          istediğin ana tek komutla döner. Bir haftanın çalışmasını silsen bile Git ile
          geri alabilirsin — ama sadece commit ettiysen.
        </p>
        <p>
          Claude Code değişiklik yaparken Git geçmişini okur, commit mesajları yazar ve
          gerektiğinde branch oluşturur. Git'i bilmek Claude Code'un ne yaptığını anlamak
          demektir.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Adım Adım: İlk Commit</h2>
        <CodeBlock lang="bash" code={`# 1. Depoyu başlat
git init

# 2. Kim olduğunu tanıt (bir kez yapılır)
git config --global user.name  "Adın Soyadın"
git config --global user.email "email@ornek.com"

# 3. .gitignore oluştur (kritik!)
echo "node_modules/" >> .gitignore
echo ".env"          >> .gitignore
echo ".DS_Store"     >> .gitignore

# 4. Durumu kontrol et
git status

# 5. Dosyaları sahneye al
git add .

# 6. İlk commit
git commit -m "feat: projeyi başlat"

# 7. Uzak repo bağla ve push et
git remote add origin https://github.com/kullanici/repo.git
git push -u origin main`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">.gitignore Neden Şart?</h2>
        <p>
          .gitignore olmadan <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">git add .</code>{' '}
          her şeyi commit eder — API key'lerin, 300 MB'lık node_modules, yerel ayar
          dosyaların GitHub'a gider. GitHub botları sızdırılmış key'leri dakikalar içinde
          bulur ve Anthropic otomatik iptal eder.
        </p>
        <CodeBlock lang="bash" code={`# Tipik Node.js projesi için .gitignore
node_modules/
dist/
build/
.env
.env.local
.env.*.local
*.log
.DS_Store
.vscode/settings.json
coverage/`} />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code + Git: Önerilen İş Akışı</h2>
        <p>
          Claude Code değişiklikleri otomatik commit <em>etmez</em>. Bu bilinçli bir
          tasarım kararı — sen incelemeden hiçbir şey Git geçmişine girmez.
        </p>
        <CodeBlock lang="bash" code={`# 1. Temiz bir feature branch'te başla
git checkout -b feature/jwt-auth

# 2. Claude Code'u başlat ve görevi ver
claude "src/auth/login.ts içindeki session auth'u JWT'ye taşı"

# 3. Claude değiştirir, sen incelersin
git diff

# 4. Değişiklikler iyi görünüyorsa seçerek ekle
git add -p          # satır satır onay — en güvenli yol

# 5. Commit et
git commit -m "feat(auth): JWT token tabanlı kimlik doğrulama"

# 6. Test et
npm test

# 7. PR aç
git push origin feature/jwt-auth`} />

        <div className="bg-indigo-50 dark:bg-gold-900/10 border border-indigo-200 dark:border-gold-400/20 rounded-lg p-4 text-sm text-indigo-700 dark:text-gold-300">
          <strong>İpucu:</strong>{' '}
          <code className="font-mono bg-indigo-100 dark:bg-gold-900/20 px-1 rounded">git add -p</code>{' '}
          ("patch mode") her değişikliği tek tek gösterir ve onay ister. Claude'un
          istenmeden değiştirdiği satırları fark etmenin en kolay yolu budur.
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Claude Code Oturumunda Terminal: ! Öneki</h2>
        <p>
          Claude Code oturumu içindeyken{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1.5 py-0.5 rounded text-sm">!</code>{' '}
          önekiyle terminal komutu çalıştırabilirsin. Çıktı doğrudan Claude'un context'ine düşer.
        </p>
        <CodeBlock lang="bash" code={`# Oturum içinde:
! git status          # Claude ne değiştiğini görür
! git diff HEAD       # Tüm değişiklikleri göster
! npm test 2>&1       # Test çıktısı context'e girer
! git log --oneline -5  # Son 5 commit`} />
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Bir test hata verdiğinde{' '}
          <code className="font-mono bg-gray-100 dark:bg-surface-2 px-1 rounded">! npm test</code>{' '}
          yaz — Claude hata çıktısını okur ve düzeltmeye başlar.
          Hata mesajını kopyala-yapıştır yapmana gerek kalmaz.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Git Worktree: Paralel Çalışma</h2>
        <p>
          Git worktree, aynı repoyu birden fazla dizinde açık tutmana izin verir.
          Claude Code ile paralel özellik geliştirirken idealdir:
        </p>
        <CodeBlock lang="bash" code={`# Ana repoda ek worktree oluştur
git worktree add ../myapp-feature-auth feature/auth

# Her worktree'de bağımsız Claude oturumu başlat
cd ../myapp-feature-auth
claude "auth modülünü JWT'ye taşı"

# Ana projede çalışmaya devam et (bağımsız)
cd ~/myapp
claude "API endpoint'leri belgele"

# Worktree'yi kaldır
git worktree remove ../myapp-feature-auth`} />
        <p className="text-sm text-gray-500 dark:text-ink-faint">
          Claude Code'un <code className="font-mono">EnterWorktree</code> aracı da bunu otomatik yapar —
          izolasyon gerektiren sub-agent görevlerinde kullanılır.
        </p>
      </section>

      <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 border-amber-200 bg-gold-50/50 dark:bg-gold-900/5 bg-amber-50 p-5">
        <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 text-amber-700 mb-2 uppercase tracking-widest">altın kural</p>
        <p className="text-sm text-gray-600 dark:text-ink-muted">
          Claude Code'u kullanmadan önce temiz bir Git branch aç. Bir şeyler ters giderse{' '}
          <code className="font-mono bg-amber-100 dark:bg-gold-900/20 px-1 rounded">git checkout .</code>{' '}
          ile saniyeler içinde sıfırlarsın. Branch olmadan geri dönüş yoktur.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright">Bunu Claude Code'a Yapıştır</h2>
        <CodeBlock lang="bash" code={`> Bu projenin Git geçmişine bak (son 10 commit).
> Kod tabanının genel yapısını ve son değişikliklerin
> odak noktasını özetle. .gitignore eksik mi?
> Varsa nelerin eklenmesi gerektiğini söyle.`} />
      </section>

      <Quiz
        question="Claude Code oturumu içinde npm testini çalıştırıp çıktısını Claude'un görmesini istiyorsun. Ne yaparsın?"
        options={[
          { label: 'A', text: 'Terminali ayrı aç, çıktıyı kopyala ve Claude\'a yapıştır' },
          { label: 'B', text: '! npm test yaz — ! öneki terminali Claude\'un context\'ine bağlar' },
          { label: 'C', text: '/run npm test slash komutunu kullan' },
          { label: 'D', text: 'Claude otomatik test çalıştırır, bir şey yapmana gerek yok' },
          { label: 'E', text: 'Önce /clear yap, sonra npm test yaz' },
        ]}
        correct="B"
        explanation="! öneki Claude Code'a özgü bir operatördür. Yazdığın shell komutunu çalıştırır ve çıktıyı doğrudan konuşma context'ine ekler. Bu sayede Claude hata mesajlarını, test sonuçlarını veya git diff çıktısını okuyarak analiz edebilir."
      />

      <PageNote />
    </ContentPage>
  )
}
