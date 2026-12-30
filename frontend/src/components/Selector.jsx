// A row of large toggle buttons, used for both board and class.
export default function Selector({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-3 font-bold">{label}</legend>
      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={`rounded-2xl border-2 p-4 text-left font-bold transition hover:shadow-md ${
              value === option.id ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-200 bg-white'
            }`}
          >
            {option.name}
            {option.note && <span className="mt-1 block text-xs font-medium text-slate-500">{option.note}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
