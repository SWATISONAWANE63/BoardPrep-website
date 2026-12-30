import { Link } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig.js'
import useDocumentMeta from '../hooks/useDocumentMeta.js'

export default function InfoPage({ title, description, paragraphs, showContact }) {
  useDocumentMeta(title, description)

  return (
    <div className="container-page max-w-3xl py-16">
      <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
      {paragraphs.map((text) => (
        <p key={text} className="mt-4 leading-relaxed text-slate-600">{text}</p>
      ))}
      {showContact && (
        <p className="mt-4 font-semibold">
          Email:{' '}
          {siteConfig.contactEmail ? (
            <a className="text-brand-700 underline" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
          ) : (
            'coming soon'
          )}
        </p>
      )}
      <Link to="/" className="btn-primary mt-8">Back to homepage</Link>
    </div>
  )
}
