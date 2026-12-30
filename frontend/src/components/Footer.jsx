import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { siteConfig } from '../data/siteConfig.js'

const columns = [
  { heading: 'Explore', links: [['/previous-year-papers', 'Previous Year Papers'], ['/study-materials', 'Study Materials'], ['/mock-tests', 'Mock Tests']] },
  { heading: 'Company', links: [['/about', 'About'], ['/contact', 'Contact']] },
  { heading: 'Legal', links: [['/privacy-policy', 'Privacy Policy'], ['/terms', 'Terms and Conditions'], ['/disclaimer', 'Disclaimer']] },
]

export default function Footer() {
  return (
    <footer className="bg-ink pt-12 pb-6 text-slate-300">
      <div className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-3 text-sm">{siteConfig.tagline}</p>
          <ul className="mt-4 flex flex-wrap gap-3 text-sm" aria-label="Social media">
            {siteConfig.social.map(({ label, url }) => (
              <li key={label}>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer" className="hover:text-white">{label}</a>
                ) : (
                  <span className="text-slate-500" title="Coming soon">{label} (soon)</span>
                )}
              </li>
            ))}
          </ul>
        </div>
        {columns.map((column) => (
          <div key={column.heading}>
            <h2 className="font-bold text-white">{column.heading}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map(([to, label]) => (
                <li key={to}><Link to={to} className="hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="container-page mt-10 border-t border-slate-700 pt-5 text-xs text-slate-400">
        © {new Date().getFullYear()} {siteConfig.name}. Independent platform, not affiliated with any examination board.
      </p>
    </footer>
  )
}
