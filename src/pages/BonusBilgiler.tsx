import { useState } from 'react'

interface Item {
  title: string
  body: string
  tip: string
}

const items: Item[] = [
  {
    title: 'Claude Seni Dinliyor — Ama Ne Söylediğini Seçiyor',
    body: 'Bir şeyler ters gittiğinde ya da Claude beklenmedik bir yön seçtiğinde çoğu kişinin tepkisi aynıdır: "Neden bunu yaptı ki?" Cevap genellikle sende. Claude, söylediklerinin tamamını değil, neye öncelik verdiğini seçerek yorumlar. "Devam et, ayrıca telefonda kayma sorunu var bunu da düzelt" dediğinde Claude bunu iki ayrı görev olarak algılar ve ikisini aynı anda araştırmaya başlar. Bu bir hata değil; Claude tam istediğini yaptı. Ama sen öyle demek istememiş olabilirsin.',
    tip: 'Bir mesajda birden fazla konu açılınca Claude ikisini de ele alır. Bunu istemiyorsan görevleri ayrı mesajlara böl.',
  },
  {
    title: 'Plan Modu "Önce Konuş" Değil, "Sormadan Yazma" Demek',
    body: 'Plan modu tam olarak şu demek: Claude her dosyayı değiştirmeden önce "Bunu yapabilir miyim?" diye sorar. Araştırmayı yine yapar, kendi kendine düşünür, bir yol çizer — ama kalemi kâğıda götürmeden durur. Gerçekten "önce plan yap, onaylayayım" istiyorsan bunu promptla belirtmen gerekiyor: "Önce ne yapacağını anlat. Onayımı bekle. Sonra başla."',
    tip: 'Plan modu bir konuşma modu değil, bir onay mekanizmasıdır.',
  },
  {
    title: 'CLAUDE.md Kapandığında Geride Kalan Tek Şeydir',
    body: 'Her oturum kapanınca Claude her şeyi unutur. Ama CLAUDE.md dosyada durur ve Claude her yeni oturumda ilk oraya bakar. Bu yüzden her oturum sonunda şunu sormak bir alışkanlık meselesi: "Bugün ne yaptık, yarın nereden başlayacağız? CLAUDE.md\'yi güncelle." CLAUDE.md\'yi şişirmemek de aynı derecede önemli — her satır için sor: "Bunu kaldırırsam Claude hata yapar mı?" Hayırsa sil.',
    tip: 'Hafıza sıfırlanır ama CLAUDE.md kalmaya devam eder.',
  },
  {
    title: 'Türkçe Yazmak Token Yakıyor',
    body: 'Türkçe karakterler, aynı içeriği İngilizce yazmaktan yaklaşık %30 daha fazla token harcatır. Günlük konuşmalarında Türkçe kullanmaya devam edebilirsin. Ama tekrar tekrar okunan dosyaları — özellikle CLAUDE.md\'yi ve .claude/ altındaki kalıcı talimatları — İngilizce yazmak iyi bir alışkanlık.',
    tip: 'Sohbette Türkçe, kalıcı dosyalarda İngilizce.',
  },
  {
    title: 'Context Temiz Tutulmazsa Claude Aptallaşır',
    body: 'Uzun bir oturumda Claude\'un cevapları giderek daha muğlak hale geliyorsa kötü niyeti değil; dolu bir context window\'u suçla. /context komutuyla durumu izle. %60–70 seviyesine gelince /compact ile konuşmayı sıkıştır. Tamamen farklı bir göreve geçiyorsan /clear ile sıfırla. İki komutun farkı önemli — /compact bağlamı koruyarak küçültür, /clear tamamen siler.',
    tip: 'Token göstergesine bakma alışkanlığı edin.',
  },
  {
    title: 'Her Göreve Ayrı Oturum Aç',
    body: 'Tek bir oturumda tüm projeyi yönetmek cazip gelir. Ama her yeni mesajda tüm konuşma geçmişi yeniden gönderilir. Oturum uzadıkça her mesaj için ödenen token de artar. İyi alışkanlık: Her büyük özellik kendi oturumunda yaşar. Oturum başında CLAUDE.md\'yi okur, o göreve odaklanır, biter, CLAUDE.md\'yi günceller, kapanır.',
    tip: 'Oturum başına bir odak. Hem ucuz hem temiz.',
  },
  {
    title: '/btw ile Ana Konuşmaya Dokunmadan Soru Sor',
    body: 'Claude bir şey üzerinde çalışırken /btw komutunu kullanırsan soru ana context\'e girmez. Cevabı alırsın, konuşma kaldığı yerden devam eder. Küçük ama token açısından fark yaratan bir alışkanlık.',
    tip: 'Yan sorular için /btw kullan.',
  },
  {
    title: 'Vague Prompt Pahalıdır',
    body: '"Bunu düzelt" dediğinde Claude ne yapacağını anlamak için tüm dosyaları tarar. "src/components/Sidebar.tsx\'deki mobil overflow sorununu düzelt" dediğinde direkt hedefe gider. Spesifik olmak sadece daha iyi sonuç vermez — daha az maliyet de demektir.',
    tip: 'Ne kadar spesifik olursan o kadar az token harcar, o kadar iyi sonuç alırsın.',
  },
  {
    title: 'Prompt Mühendisliği Değil, Context Mühendisliği',
    body: 'Prompt = Ne sorduğun. Context = Ne kadar bildiği. Context engineering, Claude\'a ne zaman, nasıl ve ne kadar bilgi vereceğini bilinçli olarak tasarlamak demek. "Nasıl sorarım?" değil, "Claude\'un doğru soruya doğru cevabı verebilmesi için ne bilmesi gerekiyor?" sorusu bu. Bunu iyi yapan biri her zaman daha az token harcar, daha iyi sonuç alır.',
    tip: 'Soruyu değil, bağlamı tasarla.',
  },
  {
    title: "Claude'u Araç Olarak Değil, İşbirlikçi Olarak Gör",
    body: '"Şunu yap" yerine "Şunu birlikte düşünelim" dediğinde çıktının kalitesi değişir. Projenin amacını, kısıtlarını ve tercihlerini CLAUDE.md\'ye yaz — böylece her oturumda sıfırdan anlatmak zorunda kalmazsın.',
    tip: 'İyi bir işbirlikçi gibi davran; ona bağlamı ver, kararları birlikte al.',
  },
  {
    title: 'Modeli Göreve Göre Seç',
    body: 'Her görev için en güçlü modeli kullanmak akıllıca görünür ama değil. Başlangıç noktası Sonnet olsun. Derinlemesine analiz gereken bir şey varsa Opus\'a geç, bitince dön. Araştırma yapıyorsan Haiku düşün.',
    tip: 'Sonnet başlangıç noktası, Opus derinlik için, Haiku araştırma için.',
  },
  {
    title: "AI Slop'tan Kaçınmak için CLAUDE.md'ye Yaz",
    body: 'Claude bazen genel, klişe, "yapay zekaca" bir ton yakalar. Bunu engellemek için CLAUDE.md\'ye açıkça yaz: hangi kelimeleri kullanmasını istemiyorsun, hangi yazım tonunu tercih ediyorsun. Örnek: "Cevaplarında \'kesinlikle\', \'mükemmel\', \'harika\' gibi onaylayıcı ifadeler kullanma. Direkt cevap ver." Bu tür talimatlar CLAUDE.md\'de olunca her oturumda geçerlidir.',
    tip: 'Tonu CLAUDE.md\'de tanımla, her oturumda uygulansın.',
  },
]

function AccordionItem({ item, index }: { item: Item; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-gray-200 dark:border-border-muted rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white dark:bg-surface-1 hover:bg-gray-50 dark:hover:bg-surface-2 transition-colors group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs font-mono text-gray-300 dark:text-ink-faint shrink-0 w-5 text-right">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-sm font-semibold text-gray-900 dark:text-ink-bright group-hover:text-indigo-600 dark:group-hover:text-gold-400 transition-colors">
            {item.title}
          </span>
        </div>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 text-gray-400 dark:text-ink-faint shrink-0 ml-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 pt-1 bg-white dark:bg-surface-1 border-t border-gray-100 dark:border-border-subtle">
          <p className="text-sm text-gray-600 dark:text-ink-muted leading-relaxed mt-3">
            {item.body}
          </p>
          <div className="mt-4 rounded-lg border border-gold-200 dark:border-gold-400/20 bg-gold-50/50 dark:bg-gold-900/5 px-4 py-3">
            <span className="text-xs font-mono font-semibold text-gold-600 dark:text-gold-400 uppercase tracking-widest">
              akılda tutulacak şey
            </span>
            <p className="text-sm text-gray-700 dark:text-ink-muted mt-1">{item.tip}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function BonusBilgiler() {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-ink-bright mb-3">Bonus Bilgiler</h1>
        <p className="text-gray-500 dark:text-ink-muted text-sm leading-relaxed">
          Bunlar kılavuzlarda yazmayan şeyler. Bir süre kullandıktan sonra, bazen acı bir deneyimden sonra öğrenilir. Öğrenmeden önce bilmek istediğim şeyler.
        </p>
      </div>

      <div className="space-y-2">
        {items.map((item, i) => (
          <AccordionItem key={item.title} item={item} index={i} />
        ))}
      </div>
    </div>
  )
}
