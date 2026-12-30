import { ArrowRight, Search } from 'lucide-react'
import HeroIllustration from './HeroIllustration.jsx'

export default function Hero({ query, onQueryChange }) {
  const submit = (event) => {
    event.preventDefault()
    document.getElementById('search-results')?.scrollIntoView()
  }

  return (
    <section className="bg-gradient-to-b from-brand-50 to-slate-50">
      <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div>
          <p className="badge">Class 10 and Class 12</p>
          <h1 className="mt-4 text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Prepare Smarter.{' '}
            <span className="bg-gradient-to-r from-blue-600 to-accent-600 bg-clip-text text-transparent">Score Better.</span>
          </h1>
          <p className="mt-4 max-w-lg text-lg text-slate-600">
            Question papers, chapter notes and practice tests for your board exams, organised in one place.
          </p>

          <form role="search" onSubmit={submit} className="mt-7 flex max-w-lg gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-md">
            <label htmlFor="site-search" className="sr-only">Search resources</label>
            <input
              id="site-search"
              type="search"
              maxLength={80}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Try “physics 2025”"
              className="min-w-0 flex-1 bg-transparent px-3 outline-none focus-visible:outline-2"
            />
            <button type="submit" className="btn-primary" aria-label="Search">
              <Search size={18} />
              <span className="hidden sm:inline">Search</span>
            </button>
          </form>

          <a href="#explore" className="btn-outline mt-5">
            Explore Resources <ArrowRight size={16} />
          </a>
        </div>
        <div className="flex justify-center"><HeroIllustration /></div>
      </div>
    </section>
  )
}
