import { useState, useEffect, useRef } from 'react'

interface Note {
  id: string
  title: string
  content: string
  updatedAt: number
}

const KEY = 'personal-notes'

function loadNotes(): Note[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

function saveNotes(notes: Note[]) {
  localStorage.setItem(KEY, JSON.stringify(notes))
}

function formatDate(ts: number) {
  return new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(ts))
}

export default function Notlar() {
  const [notes, setNotes] = useState<Note[]>(loadNotes)
  const [selectedId, setSelectedId] = useState<string | null>(notes[0]?.id ?? null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const titleRef = useRef<HTMLInputElement>(null)

  const selected = notes.find(n => n.id === selectedId) ?? null

  useEffect(() => { saveNotes(notes) }, [notes])

  const addNote = () => {
    const note: Note = {
      id: crypto.randomUUID(),
      title: 'Yeni Not',
      content: '',
      updatedAt: Date.now(),
    }
    setNotes(prev => [note, ...prev])
    setSelectedId(note.id)
    setTimeout(() => titleRef.current?.select(), 50)
  }

  const updateNote = (id: string, patch: Partial<Note>) => {
    setNotes(prev =>
      prev.map(n => n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n)
    )
  }

  const deleteNote = (id: string) => {
    const remaining = notes.filter(n => n.id !== id)
    setNotes(remaining)
    setSelectedId(remaining[0]?.id ?? null)
    setConfirmDelete(null)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Notlarım</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Tarayıcıda saklanır, internet bağlantısı gerekmez.
          </p>
        </div>
        <button
          onClick={addNote}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
        >
          + Yeni Not
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 dark:border-gray-700 p-16 text-center">
          <p className="text-gray-400 dark:text-gray-500 text-sm mb-4">
            Henüz not yok. İlk notunu oluştur.
          </p>
          <button
            onClick={addNote}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors"
          >
            İlk Notu Oluştur
          </button>
        </div>
      ) : (
        <div className="flex gap-5 h-[calc(100vh-220px)] min-h-[400px]">
          {/* Not listesi */}
          <aside className="w-56 shrink-0 flex flex-col gap-1 overflow-y-auto">
            {notes
              .slice()
              .sort((a, b) => b.updatedAt - a.updatedAt)
              .map(note => (
                <button
                  key={note.id}
                  onClick={() => setSelectedId(note.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors group ${
                    selectedId === note.id
                      ? 'bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-200 dark:border-indigo-800/50'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800 border border-transparent'
                  }`}
                >
                  <p className={`text-sm font-medium truncate ${
                    selectedId === note.id
                      ? 'text-indigo-700 dark:text-indigo-300'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {note.title || 'Başlıksız'}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 truncate">
                    {note.content ? note.content.slice(0, 40) : 'Boş not'}
                  </p>
                  <p className="text-xs text-gray-300 dark:text-gray-600 mt-0.5">
                    {formatDate(note.updatedAt)}
                  </p>
                </button>
              ))}
          </aside>

          {/* Editör */}
          {selected && (
            <div className="flex-1 flex flex-col gap-3 min-w-0">
              <div className="flex items-center gap-3">
                <input
                  ref={titleRef}
                  value={selected.title}
                  onChange={e => updateNote(selected.id, { title: e.target.value })}
                  placeholder="Not başlığı..."
                  className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm font-medium text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {confirmDelete === selected.id ? (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 dark:text-gray-400">Emin misin?</span>
                    <button
                      onClick={() => deleteNote(selected.id)}
                      className="text-xs px-2 py-1 rounded bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                    >
                      Sil
                    </button>
                    <button
                      onClick={() => setConfirmDelete(null)}
                      className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      İptal
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(selected.id)}
                    className="text-xs px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 hover:text-red-500 hover:border-red-200 dark:hover:border-red-800 transition-colors"
                  >
                    Sil
                  </button>
                )}
              </div>

              <textarea
                value={selected.content}
                onChange={e => updateNote(selected.id, { content: e.target.value })}
                placeholder="Notunu buraya yaz... Markdown desteklenmez ama düz metin her zaman çalışır."
                className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 px-4 py-3 text-sm text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none font-mono leading-relaxed"
              />

              <p className="text-xs text-gray-400 dark:text-gray-600 text-right">
                Son güncelleme: {formatDate(selected.updatedAt)} · {selected.content.length} karakter
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
