import { useState } from 'react'
import Hero from '../components/Hero.jsx'
import Section, { EmptyState } from '../components/Section.jsx'
import Selector from '../components/Selector.jsx'
import SubjectCard from '../components/SubjectCard.jsx'
import PaperCard from '../components/PaperCard.jsx'
import MaterialCard from '../components/MaterialCard.jsx'
import MockTestCard from '../components/MockTestCard.jsx'
import SearchResults from '../components/SearchResults.jsx'
import WhyChooseUs from '../components/WhyChooseUs.jsx'
import useDocumentMeta from '../hooks/useDocumentMeta.js'
import { boards, classes, getMaterials, getMockTests, getPapers, getSubjects } from '../services/resourceService.js'

export default function Home() {
  useDocumentMeta('Class 10 and 12 Board Exam Preparation', 'Previous year papers, study materials and mock tests for Class 10 and Class 12 board exam preparation.')

  const [query, setQuery] = useState('')
  const [boardId, setBoardId] = useState('msb')
  const [classId, setClassId] = useState(10)
  const [subject, setSubject] = useState('')

  const filters = { boardId, classId, subject }
  const papers = getPapers(filters)
  const materials = getMaterials(filters)
  const tests = getMockTests(filters)

  const changeClass = (id) => {
    setClassId(id)
    setSubject('') // subjects differ between classes
  }

  return (
    <>
      <Hero query={query} onQueryChange={setQuery} />
      {query.trim() && <SearchResults query={query} onClear={() => setQuery('')} />}

      <Section id="explore" title="Choose your board and class" subtitle="Everything below updates to match your choice.">
        <div className="grid gap-6 md:grid-cols-2">
          <Selector label="Board" options={boards} value={boardId} onChange={setBoardId} />
          <Selector label="Class" options={classes} value={classId} onChange={changeClass} />
        </div>
        <p className="mt-3 text-sm text-slate-500">More boards will be added later.</p>
      </Section>

      <Section title="Popular subjects" subtitle="Tap a subject to filter. Tap it again to show all. Availability can differ by board and stream.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {getSubjects(classId).map((name) => (
            <SubjectCard key={name} subject={name} selected={subject === name} onSelect={setSubject} />
          ))}
        </div>
      </Section>

      <Section id="papers" title="Previous year papers" subtitle="Demo files for testing. These are not official board papers.">
        {papers.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {papers.map((paper) => <PaperCard key={paper.id} paper={paper} />)}
          </div>
        ) : (
          <EmptyState>No demo paper for this subject yet.</EmptyState>
        )}
      </Section>

      <Section id="materials" title="Study materials" subtitle="Chapter-wise notes and revision resources.">
        {materials.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {materials.map((material) => <MaterialCard key={material.id} material={material} />)}
          </div>
        ) : (
          <EmptyState>No demo material for this subject yet.</EmptyState>
        )}
      </Section>

      <Section id="mock-tests" title="Practise with mock tests" subtitle="Try a sample question now. Full timed tests come in Phase 2.">
        {tests.length ? (
          <div className="grid items-start gap-4 md:grid-cols-2">
            {tests.map((test) => <MockTestCard key={test.id} test={test} />)}
          </div>
        ) : (
          <EmptyState>No demo test for this subject yet.</EmptyState>
        )}
      </Section>

      <WhyChooseUs />
    </>
  )
}
