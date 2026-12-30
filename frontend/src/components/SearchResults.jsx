import Section, { EmptyState } from './Section.jsx'
import PaperCard from './PaperCard.jsx'
import MaterialCard from './MaterialCard.jsx'
import { searchResources } from '../services/resourceService.js'

export default function SearchResults({ query, onClear }) {
  const { papers, materials } = searchResources(query)
  const total = papers.length + materials.length

  return (
    <Section id="search-results" title="Search results" subtitle={`${total} demo ${total === 1 ? 'resource' : 'resources'} for “${query.trim()}”`}>
      <button type="button" className="btn-outline mb-5" onClick={onClear}>Clear search</button>
      {total === 0 ? (
        <EmptyState>Nothing found. Try a subject, chapter, board or year.</EmptyState>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {papers.map((paper) => <PaperCard key={paper.id} paper={paper} />)}
          {materials.map((material) => <MaterialCard key={material.id} material={material} />)}
        </div>
      )}
    </Section>
  )
}
