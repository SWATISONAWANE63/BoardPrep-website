import { useState } from 'react'
import { Clock, ListChecks } from 'lucide-react'

export default function MockTestCard({ test }) {
  const [open, setOpen] = useState(false)
  const [choice, setChoice] = useState(null)
  const { question, options, answer } = test.sample

  const optionClass = (index) => {
    if (choice === null) return 'border-slate-200 hover:border-brand-600'
    if (index === answer) return 'border-emerald-600 bg-emerald-50'
    if (index === choice) return 'border-rose-600 bg-rose-50'
    return 'border-slate-200 opacity-60'
  }

  return (
    <article className="card">
      <span className="badge-demo">DEMO</span>
      <h3 className="mt-3 text-lg font-bold">Class {test.classId} {test.subject}</h3>
      <p className="mt-2 flex flex-wrap gap-4 text-sm text-slate-600">
        <span className="flex items-center gap-1"><ListChecks size={16} /> {test.questions} questions planned</span>
        <span className="flex items-center gap-1"><Clock size={16} /> {test.minutes} minutes</span>
      </p>

      <button type="button" className="btn-outline mt-4" aria-expanded={open} onClick={() => { setOpen(!open); setChoice(null) }}>
        {open ? 'Close' : 'Try a sample question'}
      </button>

      {open && (
        <div className="mt-4">
          <p className="font-semibold">{question}</p>
          <div className="mt-3 space-y-2">
            {options.map((option, index) => (
              <button
                key={option}
                type="button"
                disabled={choice !== null}
                onClick={() => setChoice(index)}
                className={`block w-full rounded-xl border-2 px-3 py-2 text-left text-sm ${optionClass(index)}`}
              >
                {option}
              </button>
            ))}
          </div>
          <p role="status" className="mt-3 text-sm font-bold">
            {choice !== null && (choice === answer ? 'Correct!' : `Not quite. Correct answer: ${options[answer]}`)}
          </p>
        </div>
      )}
    </article>
  )
}
