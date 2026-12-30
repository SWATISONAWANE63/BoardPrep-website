import { Atom, BookOpen, Calculator, ChartColumn, Code, FlaskConical, Globe, Languages, Landmark, Leaf, Microscope, Briefcase } from 'lucide-react'

const icons = {
  Mathematics: Calculator, Science: Microscope, Physics: Atom, Chemistry: FlaskConical, Biology: Leaf,
  Marathi: Languages, Hindi: Languages, 'Social Science': Globe, Accountancy: ChartColumn, Economics: ChartColumn,
  'Business Studies': Briefcase, History: Landmark, 'Political Science': Landmark, 'Computer Science': Code,
}

export default function SubjectCard({ subject, selected, onSelect }) {
  const Icon = icons[subject] ?? BookOpen
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(selected ? '' : subject)}
      className={`card flex flex-col items-center gap-3 text-center ${selected ? 'border-brand-600 ring-2 ring-brand-600' : ''}`}
    >
      <span className="rounded-xl bg-brand-50 p-3 text-brand-600"><Icon /></span>
      <span className="text-sm font-bold">{subject}</span>
    </button>
  )
}
