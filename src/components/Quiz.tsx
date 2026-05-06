import { useState } from 'react'

interface Option {
  label: string
  text: string
}

interface Props {
  question: string
  options: Option[]
  correct: string
  explanation: string
}

export default function Quiz({ question, options, correct, explanation }: Props) {
  const [selected, setSelected] = useState<string | null>(null)
  const answered = selected !== null
  const isCorrect = selected === correct

  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden my-6">
      <div className="bg-gray-50 dark:bg-gray-800 px-5 py-3 border-b border-gray-200 dark:border-gray-700">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Bilgi Kontrolü
        </span>
      </div>
      <div className="p-5 space-y-4 bg-white dark:bg-gray-900">
        <p className="font-medium text-gray-800 dark:text-gray-200">{question}</p>
        <ul className="space-y-2">
          {options.map(opt => {
            const isSelected = selected === opt.label
            const isRight = opt.label === correct
            let cls =
              'w-full text-left flex items-start gap-3 px-4 py-3 rounded-lg border text-sm transition-colors '
            if (!answered) {
              cls += 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-gray-700 dark:text-gray-300'
            } else if (isRight) {
              cls += 'border-emerald-400 dark:border-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-800 dark:text-emerald-200'
            } else if (isSelected) {
              cls += 'border-red-300 dark:border-red-700 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
            } else {
              cls += 'border-gray-100 dark:border-gray-800 text-gray-400 dark:text-gray-600'
            }
            return (
              <li key={opt.label}>
                <button className={cls} onClick={() => !answered && setSelected(opt.label)} disabled={answered}>
                  <span className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold
                    ${answered && isRight ? 'border-emerald-500 bg-emerald-500 text-white' :
                      answered && isSelected ? 'border-red-400 bg-red-400 text-white' :
                      'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400'}`}>
                    {answered && isRight ? '✓' : answered && isSelected ? '✗' : opt.label}
                  </span>
                  <span>{opt.text}</span>
                </button>
              </li>
            )
          })}
        </ul>
        {answered && (
          <div className={`rounded-lg p-4 text-sm ${isCorrect
            ? 'bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-200'
            : 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 text-amber-800 dark:text-amber-200'}`}>
            <span className="font-semibold">{isCorrect ? 'Doğru! ' : `Doğru cevap: ${correct}. `}</span>
            {explanation}
          </div>
        )}
      </div>
    </div>
  )
}
