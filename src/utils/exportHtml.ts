interface Note {
  id: string
  title: string
  content: string
  updatedAt: number
}

function loadNotes(): Note[] {
  try {
    return JSON.parse(localStorage.getItem('personal-notes') ?? '[]')
  } catch {
    return []
  }
}

function formatDate(ts: number) {
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(ts))
}

const cheatSections = [
  {
    title: 'Temel Komutlar',
    items: [
      { cmd: 'claude', desc: 'Interactive mod — sohbet başlat' },
      { cmd: 'claude "görev"', desc: 'Tek satır görev ver, çıktı al' },
      { cmd: 'claude -p "prompt"', desc: 'Pipe modunda çalıştır (stdin/stdout)' },
      { cmd: 'claude --continue', desc: 'Son konuşmayı devam ettir' },
      { cmd: 'claude --resume', desc: 'Geçmiş oturumu seç ve devam ettir' },
      { cmd: 'claude --model claude-opus-4-7', desc: 'Belirli model ile başlat' },
    ],
  },
  {
    title: 'Başlatma Bayrakları',
    items: [
      { cmd: '--print / -p', desc: 'Çıktıyı stdout\'a yazdır' },
      { cmd: '--verbose', desc: 'Araç çağrılarını ve düşünceleri göster' },
      { cmd: '--output-format json', desc: 'Çıktıyı JSON formatında ver' },
      { cmd: '--max-turns N', desc: 'Ajan döngüsünü N turla sınırla' },
      { cmd: '--allowedTools "Bash,Read"', desc: 'Sadece belirtilen araçlara izin ver' },
    ],
  },
  {
    title: 'Slash Komutları',
    items: [
      { cmd: '/help', desc: 'Tüm slash komutlarını listele' },
      { cmd: '/clear', desc: 'Konuşma geçmişini temizle' },
      { cmd: '/compact', desc: 'Bağlamı özetle, token kullanımını azalt' },
      { cmd: '/status', desc: 'Model, token ve yapılandırmayı göster' },
      { cmd: '/model', desc: 'Oturum içinde model değiştir' },
      { cmd: '/review', desc: 'Mevcut branch\'i code review yap' },
      { cmd: '/init', desc: 'CLAUDE.md oluştur veya güncelle' },
    ],
  },
  {
    title: 'Plan Mode',
    items: [
      { cmd: '/plan', desc: 'Plan moduna gir — Claude yazmaz, sadece planlar' },
      { cmd: 'Shift + Tab', desc: 'Auto-accept modunu aç/kapat' },
      { cmd: 'Esc', desc: 'Mevcut işlemi iptal et' },
    ],
  },
  {
    title: 'Klavye Kısayolları',
    items: [
      { cmd: 'Ctrl + C', desc: 'Yanıtı iptal et / işlemi durdur' },
      { cmd: 'Ctrl + L', desc: 'Ekranı temizle (geçmiş korunur)' },
      { cmd: '↑ / ↓', desc: 'Komut geçmişinde gezin' },
      { cmd: 'Shift + Enter', desc: 'Çok satırlı girdi — yeni satır ekle' },
    ],
  },
  {
    title: 'MCP Komutları',
    items: [
      { cmd: 'claude mcp add <isim> <komut>', desc: 'MCP sunucusu ekle' },
      { cmd: 'claude mcp list', desc: 'Kayıtlı sunucuları listele' },
      { cmd: 'claude mcp remove <isim>', desc: 'MCP sunucusunu kaldır' },
      { cmd: '/mcp', desc: 'Oturum içinde MCP durumunu kontrol et' },
    ],
  },
]

function esc(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function exportHtml() {
  const notes = loadNotes().sort((a, b) => b.updatedAt - a.updatedAt)
  const now = formatDate(Date.now())

  const cheatHtml = cheatSections.map(section => `
    <section class="section">
      <h2 class="section-title">${esc(section.title)}</h2>
      <table class="table">
        <tbody>
          ${section.items.map(item => `
            <tr>
              <td class="cmd">${esc(item.cmd)}</td>
              <td class="desc">${esc(item.desc)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>
  `).join('')

  const notesHtml = notes.length === 0
    ? '<p class="empty">Henüz not yok.</p>'
    : notes.map(note => `
        <div class="note">
          <h3 class="note-title">${esc(note.title || 'Başlıksız')}</h3>
          <p class="note-meta">${esc(formatDate(note.updatedAt))}</p>
          <pre class="note-content">${esc(note.content)}</pre>
        </div>
      `).join('')

  const html = `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Claude Code Rehberi — Export</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 14px;
      line-height: 1.6;
      color: #1f2937;
      background: #f9fafb;
      padding: 40px 24px;
    }
    .container { max-width: 860px; margin: 0 auto; }
    header { margin-bottom: 40px; border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; }
    header h1 { font-size: 28px; font-weight: 700; color: #111827; }
    header p { color: #6b7280; margin-top: 6px; font-size: 13px; }
    h2.page-title {
      font-size: 20px; font-weight: 700; color: #111827;
      margin: 40px 0 20px; padding-bottom: 8px;
      border-bottom: 1px solid #e5e7eb;
    }
    .section { margin-bottom: 32px; }
    .section-title {
      font-size: 11px; font-weight: 600; text-transform: uppercase;
      letter-spacing: .08em; color: #9ca3af; margin-bottom: 10px;
    }
    .table { width: 100%; border-collapse: collapse; background: #fff;
      border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden; }
    .table tr { border-bottom: 1px solid #f3f4f6; }
    .table tr:last-child { border-bottom: none; }
    .table tr:hover { background: #f9fafb; }
    .cmd {
      font-family: 'Fira Code', 'Cascadia Code', Consolas, monospace;
      font-size: 13px; color: #4f46e5;
      background: #eef2ff; padding: 10px 14px;
      white-space: nowrap; width: 1%; border-right: 1px solid #f3f4f6;
    }
    .desc { padding: 10px 14px; color: #374151; }
    .note { background: #fff; border: 1px solid #e5e7eb; border-radius: 10px;
      padding: 20px; margin-bottom: 16px; }
    .note-title { font-size: 16px; font-weight: 600; color: #111827; }
    .note-meta { font-size: 12px; color: #9ca3af; margin: 4px 0 12px; }
    .note-content {
      font-family: 'Fira Code', Consolas, monospace; font-size: 13px;
      color: #374151; white-space: pre-wrap; line-height: 1.7;
      background: #f9fafb; border: 1px solid #f3f4f6;
      border-radius: 6px; padding: 12px;
    }
    .empty { color: #9ca3af; font-style: italic; }
    footer { margin-top: 48px; padding-top: 16px; border-top: 1px solid #e5e7eb;
      font-size: 12px; color: #9ca3af; text-align: center; }
    @media print {
      body { background: #fff; padding: 0; }
      .section { page-break-inside: avoid; }
      .note { page-break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>Claude Code Rehberi</h1>
      <p>Dışa aktarma tarihi: ${now}</p>
    </header>

    <h2 class="page-title">Cheatsheet — Hızlı Referans</h2>
    ${cheatHtml}

    <h2 class="page-title">Kişisel Notlarım</h2>
    ${notesHtml}

    <footer>
      Claude Code Rehberi &mdash; claude-code-rehberi
    </footer>
  </div>
</body>
</html>`

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `claude-code-rehberi-${new Date().toISOString().slice(0, 10)}.html`
  a.click()
  URL.revokeObjectURL(url)
}
