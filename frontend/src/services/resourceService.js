// The only file that knows where data comes from.
// Phase 3 will replace these functions with Axios calls to Spring Boot.
import data from '../data/demoContent.json'

export const boards = data.boards
export const classes = data.classes
export const getSubjects = (classId) => data.subjects[classId]

export const getBoardName = (boardId) => boards.find((b) => b.id === boardId)?.name ?? ''

export const getPdfUrl = (id) => `${import.meta.env.BASE_URL}demo/${id}.pdf`

// A filter that is left empty is ignored. Mock tests have no boardId (shared by all boards).
function matches(item, { boardId, classId, subject }) {
  return (
    (!boardId || !item.boardId || item.boardId === boardId) &&
    (!classId || item.classId === classId) &&
    (!subject || item.subject === subject)
  )
}

export const getPapers = (filters = {}) => data.papers.filter((p) => matches(p, filters))
export const getMaterials = (filters = {}) => data.materials.filter((m) => matches(m, filters))
export const getMockTests = (filters = {}) => data.mockTests.filter((t) => matches(t, filters))

// Every word typed must appear somewhere in the item.
export function searchResources(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = (item, extra) => {
    const text = [item.subject, item.chapter, item.type, item.year, `class ${item.classId}`, getBoardName(item.boardId), extra]
      .join(' ')
      .toLowerCase()
    return words.every((w) => text.includes(w))
  }
  return {
    papers: data.papers.filter((p) => found(p, 'previous year question paper')),
    materials: data.materials.filter((m) => found(m, 'study material')),
  }
}
