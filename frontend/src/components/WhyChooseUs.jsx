import { FileCheck, FolderTree, MousePointerClick, Target } from 'lucide-react'
import Section from './Section.jsx'

const reasons = [
  [MousePointerClick, 'Easy access', 'Find what you need in a few taps, on any device.'],
  [FolderTree, 'Organised material', 'Sorted by board, class, subject and chapter.'],
  [FileCheck, 'Previous year papers', 'Practise with the exam format in front of you.'],
  [Target, 'Exam support', 'Revision notes and practice tests to find weak spots.'],
]

export default function WhyChooseUs() {
  return (
    <Section title="Why choose BoardPrep">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(([Icon, title, text]) => (
          <div key={title} className="card">
            <Icon className="text-accent-600" />
            <h3 className="mt-3 font-bold">{title}</h3>
            <p className="mt-1 text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
