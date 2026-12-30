import { Download, Eye } from 'lucide-react'
import { getBoardName, getPdfUrl } from '../services/resourceService.js'

export default function PaperCard({ paper }) {
  const url = getPdfUrl(paper.id)
  const title = `${paper.subject} Sample Paper ${paper.year}`

  return (
    <article className="card flex flex-col">
      <div className="flex items-center justify-between">
        <span className="badge">Class {paper.classId}</span>
        <span className="badge-demo">DEMO</span>
      </div>
      <h3 className="mt-3 text-lg font-bold">{title}</h3>
      <dl className="mt-3 mb-5 grid grid-cols-2 gap-2 text-sm">
        {[['Subject', paper.subject], ['Board', getBoardName(paper.boardId)], ['Year', paper.year], ['Medium', paper.medium]].map(([term, value]) => (
          <div key={term}>
            <dt className="text-slate-500">{term}</dt>
            <dd className="font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto flex gap-2">
        <a href={url} download={`BoardPrep-DEMO-${paper.id}.pdf`} className="btn-primary flex-1" aria-label={`Download ${title}`}>
          <Download size={16} /> Download
        </a>
        <a href={url} target="_blank" rel="noreferrer" className="btn-outline" aria-label={`Preview ${title}`}>
          <Eye size={16} />
        </a>
      </div>
    </article>
  )
}
