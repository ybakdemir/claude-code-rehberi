import { useState } from 'react'
import CopyButton from '../../components/CopyButton'

type TaskType = 'refactor' | 'bugfix' | 'test' | 'docs' | 'feature' | ''

interface FormState {
  taskType: TaskType
  filePath: string
  description: string
  expected: string
  actual: string
  constraints: string
  context: string
}

const taskTypes: { value: TaskType; label: string; icon: string }[] = [
  { value: 'bugfix', label: 'Bug Düzelt', icon: '🐛' },
  { value: 'feature', label: 'Yeni Özellik', icon: '✨' },
  { value: 'refactor', label: 'Refactor', icon: '♻️' },
  { value: 'test', label: 'Test Yaz', icon: '🧪' },
  { value: 'docs', label: 'Belgeleme', icon: '📝' },
]

function buildPrompt(form: FormState): string {
  if (!form.taskType) return ''

  const lines: string[] = []

  if (form.taskType === 'bugfix') {
    if (form.filePath) lines.push(`${form.filePath} dosyasında bir hata var.`)
    if (form.description) lines.push(`\nHata: ${form.description}`)
    if (form.actual) lines.push(`Mevcut davranış: ${form.actual}`)
    if (form.expected) lines.push(`Beklenen davranış: ${form.expected}`)
    if (form.context) lines.push(`\nEk bağlam: ${form.context}`)
    if (form.constraints) lines.push(`\nKısıtlamalar: ${form.constraints}`)
    lines.push('\nHatayı tespit et ve düzelt.')
  }

  if (form.taskType === 'feature') {
    if (form.description) lines.push(`Yeni özellik: ${form.description}`)
    if (form.filePath) lines.push(`İlgili dosya/klasör: ${form.filePath}`)
    if (form.expected) lines.push(`\nBeklenen davranış:\n${form.expected}`)
    if (form.context) lines.push(`\nBağlam: ${form.context}`)
    if (form.constraints) lines.push(`\nKısıtlamalar:\n${form.constraints}`)
    lines.push('\nÖnce planı göster, onayımdan sonra uygula.')
  }

  if (form.taskType === 'refactor') {
    if (form.filePath) lines.push(`${form.filePath} dosyasını refactor et.`)
    if (form.description) lines.push(`\nAmaç: ${form.description}`)
    if (form.constraints) lines.push(`\nKısıtlamalar:\n${form.constraints}`)
    if (form.context) lines.push(`\nEk bağlam: ${form.context}`)
    lines.push('\nDavranışı değiştirme, sadece yapıyı iyileştir.')
    lines.push('Değişiklik öncesi ve sonrası farkı özetle.')
  }

  if (form.taskType === 'test') {
    if (form.filePath) lines.push(`${form.filePath} için birim testleri yaz.`)
    if (form.description) lines.push(`\nTest kapsamı: ${form.description}`)
    if (form.expected) lines.push(`Test edilecek senaryolar:\n${form.expected}`)
    if (form.constraints) lines.push(`\nKısıtlamalar: ${form.constraints}`)
    if (form.context) lines.push(`\nTest framework: ${form.context}`)
  }

  if (form.taskType === 'docs') {
    if (form.filePath) lines.push(`${form.filePath} dosyasını belgele.`)
    if (form.description) lines.push(`\nBelgeleme kapsamı: ${form.description}`)
    if (form.constraints) lines.push(`\nKısıtlamalar: ${form.constraints}`)
    if (form.context) lines.push(`\nEk bağlam: ${form.context}`)
    lines.push('\nMevcut kodu değiştirme.')
  }

  return lines.filter(Boolean).join('\n')
}

const placeholders: Record<string, Partial<Record<keyof FormState, string>>> = {
  bugfix: {
    filePath: 'src/auth/login.ts:45',
    description: 'handleLogin fonksiyonu yanlış şifrede 500 dönüyor',
    actual: '500 Internal Server Error',
    expected: '401 Unauthorized',
    constraints: 'Sadece hata yakalamayı düzelt, fonksiyon imzasını değiştirme',
    context: 'Express + Passport.js kullanıyoruz',
  },
  feature: {
    filePath: 'src/components/',
    description: 'Kullanıcı profil sayfasına avatar yükleme ekle',
    expected: 'Kullanıcı bir resim seçebilmeli, önizleyebilmeli ve kaydedebilmeli',
    constraints: 'S3 yerine local storage kullan, max 2MB',
    context: 'React + Tailwind, mevcut form bileşenleri src/components/Form/ altında',
  },
  refactor: {
    filePath: 'src/utils/helpers.ts',
    description: 'Tekrar eden kod bloklarını fonksiyonlara çıkar',
    constraints: 'Public API değişmesin, testler geçmeye devam etsin',
    context: '',
  },
  test: {
    filePath: 'src/utils/formatDate.ts',
    description: 'Tüm exported fonksiyonlar',
    expected: 'Geçerli tarih, geçersiz tarih, sınır değerleri, timezone farkları',
    constraints: 'Mock kullanma, gerçek değerlerle test et',
    context: 'Vitest + Testing Library',
  },
  docs: {
    filePath: 'src/api/client.ts',
    description: 'Tüm exported sınıf ve fonksiyonlar için JSDoc',
    constraints: 'Sadece yorum ekle, kodu değiştirme',
    context: '',
  },
}

export default function PromptOlusturucu() {
  const [form, setForm] = useState<FormState>({
    taskType: '',
    filePath: '',
    description: '',
    expected: '',
    actual: '',
    constraints: '',
    context: '',
  })

  const prompt = buildPrompt(form)
  const ph = form.taskType ? placeholders[form.taskType] ?? {} : {}

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [key]: e.target.value }))

  const selectTask = (value: TaskType) => {
    setForm({ taskType: value, filePath: '', description: '', expected: '', actual: '', constraints: '', context: '' })
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Prompt Oluşturucu</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Görev tipini seç, alanları doldur — etkili bir Claude Code promptu otomatik oluşsun.
        </p>
      </div>

      {/* Görev tipi */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
          Görev Tipi
        </label>
        <div className="flex flex-wrap gap-2">
          {taskTypes.map(t => (
            <button
              key={t.value}
              onClick={() => selectTask(t.value)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium transition-colors ${
                form.taskType === t.value
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-900'
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {form.taskType && (
        <div className="space-y-5">
          {/* Dosya yolu */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Dosya / Klasör Yolu
            </label>
            <input
              type="text"
              value={form.filePath}
              onChange={set('filePath')}
              placeholder={ph.filePath ?? 'src/...'}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 font-mono placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Açıklama */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {form.taskType === 'bugfix' ? 'Hata Açıklaması' :
               form.taskType === 'feature' ? 'Özellik Açıklaması' :
               form.taskType === 'refactor' ? 'Refactor Amacı' :
               form.taskType === 'test' ? 'Test Kapsamı' : 'Belgeleme Kapsamı'}
            </label>
            <textarea
              value={form.description}
              onChange={set('description')}
              placeholder={ph.description ?? ''}
              rows={2}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* Mevcut / Beklenen — sadece bugfix ve feature için */}
          {(form.taskType === 'bugfix') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Mevcut Davranış</label>
                <textarea
                  value={form.actual}
                  onChange={set('actual')}
                  placeholder={ph.actual ?? ''}
                  rows={2}
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Beklenen Davranış</label>
                <textarea
                  value={form.expected}
                  onChange={set('expected')}
                  placeholder={ph.expected ?? ''}
                  rows={2}
                  className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>
            </div>
          )}

          {(form.taskType === 'feature' || form.taskType === 'test') && (
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {form.taskType === 'feature' ? 'Beklenen Davranış' : 'Test Senaryoları'}
              </label>
              <textarea
                value={form.expected}
                onChange={set('expected')}
                placeholder={ph.expected ?? ''}
                rows={3}
                className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>
          )}

          {/* Kısıtlamalar */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Kısıtlamalar <span className="text-gray-400 font-normal">(opsiyonel)</span>
            </label>
            <textarea
              value={form.constraints}
              onChange={set('constraints')}
              placeholder={ph.constraints ?? 'Değiştirmemesini istediğin şeyler...'}
              rows={2}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* Ek bağlam */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              {form.taskType === 'test' ? 'Test Framework' : 'Ek Bağlam'}{' '}
              <span className="text-gray-400 font-normal">(opsiyonel)</span>
            </label>
            <input
              type="text"
              value={form.context}
              onChange={set('context')}
              placeholder={ph.context ?? 'Stack, kütüphane, özel koşullar...'}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      )}

      {/* Üretilen prompt */}
      {prompt && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">Oluşturulan Prompt</h2>
            <CopyButton text={prompt} />
          </div>
          <pre className="whitespace-pre-wrap rounded-xl border border-indigo-200 dark:border-indigo-800/50 bg-indigo-50 dark:bg-indigo-900/20 p-5 text-sm text-indigo-900 dark:text-indigo-200 font-mono leading-relaxed">
            {prompt}
          </pre>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Bu promptu Claude Code'a yapıştır. Daha iyi sonuçlar için kendi projenin detaylarına göre düzenleyebilirsin.
          </p>
        </div>
      )}

      {!form.taskType && (
        <div className="rounded-xl border border-dashed border-gray-200 dark:border-gray-700 p-10 text-center">
          <p className="text-gray-400 dark:text-gray-500 text-sm">
            Başlamak için yukarıdan bir görev tipi seç.
          </p>
        </div>
      )}
    </div>
  )
}
