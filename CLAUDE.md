# Claude Code Rehberi

React + Vite + TypeScript + Tailwind CSS v4 ile yazılmış Türkçe Claude Code eğitim sitesi.

## Stack
- React 19, Vite 8, TypeScript strict, Tailwind v4, React Router v7
- Bileşenler: `ContentPage`, `CodeBlock`, `Quiz`, `PageNote`, `Sidebar`, `Topbar`
- Tema: siyah/altın (`@theme` token'ları: `gold-*`, `surface-*`, `ink-*`, `border-*`), varsayılan dark

## Komutlar
```bash
npm run dev      # Geliştirme sunucusu (genellikle :5173 veya :5174)
npm run build    # tsc + vite build
npm run preview  # Build önizleme
```

## Proje Yapısı
```
src/
  pages/
    seviye0/   ApiNedir, TerminalGit, ContextPrompt
    seviye1/   Kurulum, ClaudeMd, TemelKomutlar
    seviye2/   PlanMode, PromptMuhendisligi, Skills
    seviye3/   Mcp, SubAgents
    seviye4/   Hooks, Cicd
    seviye5/   Guvenlik, Takim
    uygula/    GitEntegrasyonu, CanliKontrol, Deploy, Claudeignore
    para/      Ajansi, Saas, Lansman
    araclar/   PromptOlusturucu, ClaudeMdSablonlari, Notlar
  components/  Layout, Sidebar, Topbar, ContentPage, CodeBlock, Quiz, PageNote, CopyButton
  context/     ThemeContext, ProgressContext
```

## Sayfa Şablonu
Her içerik sayfası şu yapıyı izler:
```tsx
<ContentPage title="..." readingTime={N} prev={{...}} next={{...}}>
  <h2 className="text-xl font-semibold text-gray-900 dark:text-ink-bright ...">Başlık</h2>
  <p>İçerik — dark mode: text-ink-muted, bg-surface-*, border-border-muted</p>
  <CodeBlock lang="bash" code={`...`} />
  {/* callout kutusu */}
  <div className="rounded-xl border border-gold-200 dark:border-gold-400/20 bg-gold-50/50 dark:bg-gold-900/5 p-5">
    <p className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 mb-2 uppercase tracking-widest">altın kural</p>
  </div>
  <Quiz question="..." options={[...]} correct="X" explanation="..." />
  <PageNote />
</ContentPage>
```

## Kurallar
- Dark mode renkleri: `dark:text-ink-bright/muted/faint`, `dark:bg-surface-0/1/2`, `dark:border-border-subtle/muted`
- Vurgu rengi (dark): `dark:text-gold-400`, `dark:bg-gold-900/10`, `dark:border-gold-400/20`
- Gray sınıflarını dark mode'da KULLANMA — hepsi `ink-*` / `surface-*` ile değiştirildi
- Yeni sayfa eklenince: App.tsx (route), Sidebar.tsx (navitem), Topbar.tsx (breadcrumb)
- Her sayfada Quiz + PageNote + altın kural kutusu olmalı

---

## Geçmiş Oturumlarda Yapılanlar

### Oturum 1 (Tasarım & Temel Yapı)
1. **Siyah/altın tasarım sistemi** — `index.css` @theme token'ları, tüm bileşenler güncellendi
2. **Seviye 4** — `Hooks.tsx`, `Cicd.tsx`
3. **Seviye 5** — `Guvenlik.tsx`, `Takim.tsx`
4. **Tüm mevcut sayfalar genişletildi** (Seviye 0–3, 8 sayfa) + Quiz/PageNote eklendi
5. **"Uygulamaya Koy" bölümü tamamlandı** — `GitEntegrasyonu.tsx`, `CanliKontrol.tsx`, `Deploy.tsx`, `Claudeignore.tsx`

### Oturum 2 (Notion Entegrasyonu + Deploy)
6. **Madde 2** — Tüm 6 seviyenin ilk sayfasına "Bu Seviyenin Tuzağı" kırmızı kutusu eklendi
7. **Madde 3** — Cheatsheet'e "Maliyet & Token Optimizasyonu" kategorisi eklendi
8. **Madde 4** — Cheatsheet'e "Git & Versiyon Kontrolü" kategorisi eklendi
9. **Madde 5** — TemelKomutlar'a `--dangerously-skip-permissions` uyarı bölümü eklendi
10. **Madde 6** — "Deploy & Para Kazanma" bölümü oluşturuldu: `Ajansi.tsx`, `Saas.tsx`, `Lansman.tsx`
11. **Madde 7** — Home sayfasına dönen motivasyon sözleri (6 söz, 8sn interval, dot nav)
12. **GitHub** — `https://github.com/ybakdemir/claude-code-rehberi` reposu oluşturuldu, ilk commit atıldı
13. **Vercel** — `https://claude-code-rehberi.vercel.app` adresine deploy edildi, site canlıda ve çalışıyor

### Oturum 3 (Tutarlılık Denetimi + Mobil + Bonus)
14. **Hooks.tsx** — Quiz, PageNote, altın kural kutusu eklendi; renk karışıklıkları (amber/gold) giderildi
15. **Guvenlik.tsx** — Quiz, PageNote, altın kural kutusu eklendi
16. **Mobil uyumluluk** — Hamburger menü + sidebar drawer, bottom nav (hiyerarşik, 5 sekme), collapsible sidebar bölümleri
17. **Bonus Bilgiler sayfası** — `/bonus` route, 12 accordion başlık, altın kural kutulu
18. **CLAUDE.md** — Yazım üslubu kuralları, Bonus Bilgiler içeriği, sıradaki iyileştirmeler listesi eklendi

---

## Bir Sonraki Oturumda Yapılacaklar

### Öncelikli
- [x] **Tutarlılık denetimi** — `Hooks.tsx` ve `Guvenlik.tsx` Quiz, PageNote, altın kural kutusu eklendi
- [x] **Mobil uyumluluk** — Hamburger, sidebar drawer, bottom nav, collapsible bölümler
- [x] **Bonus Bilgiler sayfası** — `/bonus` route, accordion bileşeni, 12 başlık
- [x] **Araçlar sayfaları** — `PromptOlusturucu.tsx` ve `ClaudeMdSablonlari.tsx` içerik dolu (önceki oturumdan)

### İkincil
- [ ] **Deploy sayfası** — Vercel'e ek olarak Netlify ve Railway alternatifleri eklenebilir
- [ ] **GitHub Actions bağlantısı** — Vercel GitHub entegrasyonu uyarısı aldık, düzeltilebilir (`vercel link --repo` ile)
- [ ] **Cheatsheet** — "Deploy & Para Kazanma" bölümüne özel komut/ipucu eklenebilir

---

## Yazım Üslubu

Tüm kullanıcıya dönük metinlerde bu üslup geçerlidir:

- Teknik terimler var ama her biri bağlamında geliyor, sözlük tanımı gibi değil
- Her başlığın altında o konuyu açıklayan bir paragraf var, madde listesi değil
- Onaylayıcı kelimeler yok: "harika", "mükemmel", "kesinlikle" kullanma
- Direkt yaz. Gereksiz giriş cümlesi ekleme.
- İkinci tekil şahıs (sen). Mesafeli değil, ama abartısız samimi.
- Her bölüm "Akılda tutulacak şey:" ile biten kısa bir özet cümlesi taşıyabilir

---

## Bonus Bilgiler — Sayfa İçeriği

Bu bölüm app'te "Bonus Bilgiler" sayfası olarak yer alacak. Her başlık accordion (disclosure) bileşeniyle tıklanınca açılır, varsayılan olarak kapalı başlar.

Sayfa girişi:
"Bunlar kılavuzlarda yazmayan şeyler. Bir süre kullandıktan sonra, bazen acı bir deneyimden sonra öğrenilir. Öğrenmeden önce bilmek istediğim şeyler."

### Başlıklar ve içerikleri:

**Claude Seni Dinliyor — Ama Ne Söylediğini Seçiyor**
Bir şeyler ters gittiğinde ya da Claude beklenmedik bir yön seçtiğinde çoğu kişinin tepkisi aynıdır: "Neden bunu yaptı ki?" Cevap genellikle sende. Claude, söylediklerinin tamamını değil, neye öncelik verdiğini seçerek yorumlar. "Devam et, ayrıca telefonda kayma sorunu var bunu da düzelt" dediğinde Claude bunu iki ayrı görev olarak algılar ve ikisini aynı anda araştırmaya başlar. Bu bir hata değil; Claude tam istediğini yaptı. Ama sen öyle demek istememiş olabilirsin. Akılda tutulacak şey: Bir mesajda birden fazla konu açılınca Claude ikisini de ele alır. Bunu istemiyorsan görevleri ayrı mesajlara böl.

**Plan Modu "Önce Konuş" Değil, "Sormadan Yazma" Demek**
Plan modu tam olarak şu demek: Claude her dosyayı değiştirmeden önce "Bunu yapabilir miyim?" diye sorar. Araştırmayı yine yapar, kendi kendine düşünür, bir yol çizer — ama kalemi kâğıda götürmeden durur. Gerçekten "önce plan yap, onaylayayım" istiyorsan bunu promptla belirtmen gerekiyor: "Önce ne yapacağını anlat. Onayımı bekle. Sonra başla." Akılda tutulacak şey: Plan modu bir konuşma modu değil, bir onay mekanizmasıdır.

**CLAUDE.md Kapandığında Geride Kalan Tek Şeydir**
Her oturum kapanınca Claude her şeyi unutur. Ama CLAUDE.md dosyada durur ve Claude her yeni oturumda ilk oraya bakar. Bu yüzden her oturum sonunda şunu sormak bir alışkanlık meselesi: "Bugün ne yaptık, yarın nereden başlayacağız? CLAUDE.md'yi güncelle." CLAUDE.md'yi şişirmemek de aynı derecede önemli — her satır için sor: "Bunu kaldırırsam Claude hata yapar mı?" Hayırsa sil. Akılda tutulacak şey: Hafıza sıfırlanır ama CLAUDE.md kalmaya devam eder.

**Türkçe Yazmak Token Yakıyor**
Türkçe karakterler, aynı içeriği İngilizce yazmaktan yaklaşık %30 daha fazla token harcatır. Günlük konuşmalarında Türkçe kullanmaya devam edebilirsin. Ama tekrar tekrar okunan dosyaları — özellikle CLAUDE.md'yi ve .claude/ altındaki kalıcı talimatları — İngilizce yazmak iyi bir alışkanlık. Akılda tutulacak şey: Sohbette Türkçe, kalıcı dosyalarda İngilizce.

**Context Temiz Tutulmazsa Claude Aptallaşır**
Uzun bir oturumda Claude'un cevapları giderek daha muğlak hale geliyorsa kötü niyeti değil; dolu bir context window'u suçla. /context komutuyla durumu izle. %60-70 seviyesine gelince /compact ile konuşmayı sıkıştır. Tamamen farklı bir göreve geçiyorsan /clear ile sıfırla. İki komutun farkı önemli — /compact bağlamı koruyarak küçültür, /clear tamamen siler. Akılda tutulacak şey: Ekranın altındaki token göstergesine bakma alışkanlığı edin.

**Her Göreve Ayrı Oturum Aç**
Tek bir oturumda tüm projeyi yönetmek cazip gelir. Ama her yeni mesajda tüm konuşma geçmişi yeniden gönderilir. Oturum uzadıkça her mesaj için ödenen token de artar. İyi alışkanlık: Her büyük özellik kendi oturumunda yaşar. Oturum başında CLAUDE.md'yi okur, o göreve odaklanır, biter, CLAUDE.md'yi günceller, kapanır. Akılda tutulacak şey: Oturum başına bir odak. Hem ucuz hem temiz.

**/btw ile Ana Konuşmaya Dokunmadan Soru Sor**
Claude bir şey üzerinde çalışırken /btw komutunu kullanırsan soru ana context'e girmez. Cevabı alırsın, konuşma kaldığı yerden devam eder. Küçük ama token açısından fark yaratan bir alışkanlık.

**Vague Prompt Pahalıdır**
"Bunu düzelt" dediğinde Claude ne yapacağını anlamak için tüm dosyaları tarar. "src/components/Sidebar.tsx'deki mobil overflow sorununu düzelt" dediğinde direkt hedefe gider. Spesifik olmak sadece daha iyi sonuç vermez — daha az maliyet de demektir.

**Prompt Mühendisliği Değil, Context Mühendisliği**
Prompt = Ne sorduğun. Context = Ne kadar bildiği. Context engineering, Claude'a ne zaman, nasıl ve ne kadar bilgi vereceğini bilinçli olarak tasarlamak demek. "Nasıl sorarım?" değil, "Claude'un doğru soruya doğru cevabı verebilmesi için ne bilmesi gerekiyor?" sorusu bu. Bunu iyi yapan biri her zaman daha az token harcar, daha iyi sonuç alır.

**Claude'u Araç Olarak Değil, İşbirlikçi Olarak Gör**
"Şunu yap" yerine "Şunu birlikte düşünelim" dediğinde çıktının kalitesi değişir. Projenin amacını, kısıtlarını ve tercihlerini CLAUDE.md'ye yaz — böylece her oturumda sıfırdan anlatmak zorunda kalmazsın.

**Modeli Göreve Göre Seç**
Her görev için en güçlü modeli kullanmak akıllıca görünür ama değil. Başlangıç noktası Sonnet olsun. Derinlemesine analiz gereken bir şey varsa Opus'a geç, bitince dön. Araştırma yapıyorsan Haiku düşün.

**AI Slop'tan Kaçınmak için CLAUDE.md'ye Yaz**
Claude bazen genel, klişe, "yapay zekaca" bir ton yakalar. Bunu engellemek için CLAUDE.md'ye açıkça yaz: hangi kelimeleri kullanmasını istemiyorsun, hangi yazım tonunu tercih ediyorsun. Örnek: "Cevaplarında 'kesinlikle', 'mükemmel', 'harika' gibi onaylayıcı ifadeler kullanma. Direkt cevap ver." Bu tür talimatlar CLAUDE.md'de olunca her oturumda geçerlidir.

---

## Yapılacaklar — Sıradaki İyileştirmeler

### Öncelikli
- [ ] Bonus Bilgiler sayfasındaki her başlığı accordion (disclosure) bileşenine çevir — varsayılan kapalı, tıklanınca açılsın
- [ ] Mobil sidebar sorununu çöz: 768px altında sidebar gizlensin, sol üstte hamburger ikonu eklensin, tıklanınca overlay olarak açılsın, dışa tıklanınca kapansın
- [ ] PromptOlusturucu.tsx ve ClaudeMdSablonlari.tsx sayfalarını gerçek içerikle doldur

### İkincil
- [ ] Her sayfanın sonuna "Sıradaki: [sayfa adı]" bağlantısı ekle
- [ ] Gerçek hata örnekleri ekle: "Bu hatayı gördüysen şu anlama gelir" formatında
- [ ] "Ne zaman kullanmalısın / ne zaman kullanmamalısın" kutuları — plan modu, /compact, model seçimi konuları için
- [ ] Lazy loading ekle — tüm sayfalar aynı anda yükleniyorsa mobilden yavaş açılıyor olabilir
- [ ] Deploy sayfasına Netlify ve Railway alternatifleri ekle
- [ ] Cheatsheet'e "Deploy & Para Kazanma" komutları ekle
