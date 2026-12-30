import { Download, FileText } from 'lucide-react'
import { getBoardName, getPdfUrl } from '../services/resourceService.js'

export default function MaterialCard({ material }) {
  return (
    <article className="card flex gap-4">
      <span className="h-fit rounded-xl bg-violet-50 p-3 text-accent-600"><FileText /></span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-2">
          <span className="badge">{material.type}</span>
          <span className="badge-demo">DEMO</span>
        </div>
        <h3 className="mt-2 font-bold">{material.chapter}</h3>
        <p className="text-sm text-slate-500">{material.subject} · Class {material.classId} · {getBoardName(material.boardId)}</p>
        <p className="mt-2 text-sm text-slate-600">{material.description}</p>
        <a href={getPdfUrl(material.id)} download={`BoardPrep-DEMO-${material.id}.pdf`} className="btn-outline mt-3" aria-label={`Download ${material.chapter} ${material.type}`}>
          <Download size={16} /> Download PDF
        </a>
      </div>
    </article>
  )
}
