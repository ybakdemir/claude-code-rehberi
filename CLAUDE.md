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

### Oturum 3 (Tutarlılık Denetimi)
14. **Hooks.tsx** — Quiz, PageNote, altın kural kutusu eklendi; renk karışıklıkları (amber/gold) giderildi
15. **Guvenlik.tsx** — Quiz, PageNote, altın kural kutusu eklendi

---

## Bir Sonraki Oturumda Yapılacaklar

### Öncelikli
- [x] **Tutarlılık denetimi** — `Hooks.tsx` ve `Guvenlik.tsx` Quiz, PageNote, altın kural kutusu eklendi
- [ ] **Araçlar sayfaları** — `PromptOlusturucu.tsx` ve `ClaudeMdSablonlari.tsx` içeriksiz; gerçek içerikle doldurulmalı

### İkincil
- [ ] **Deploy sayfası** — Vercel'e ek olarak Netlify ve Railway alternatifleri eklenebilir
- [ ] **GitHub Actions bağlantısı** — Vercel GitHub entegrasyonu uyarısı aldık, düzeltilebilir (`vercel link --repo` ile)
- [ ] **Cheatsheet** — "Deploy & Para Kazanma" bölümüne özel komut/ipucu eklenebilir
