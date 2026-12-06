import { useEffect, useState } from 'react'
import { defaultSections } from '../data/notes'

const STORAGE_KEY = 'studyspark.sections.v1'

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {
    return defaultSections
    }
  return defaultSections
}

export function useNotesStore() {
  const [sections, setSections] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sections))
    } catch {
        return null;
    }
  }, [sections])

  const addSection = () => {
    const id = `sec-${Date.now()}`
    setSections((prev) => [
      ...prev,
      { id, title: `Section ${prev.length + 1}`, collapsed: false, notes: [] },
    ])
    return id
  }

  const toggleSection = (sectionId) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId ? { ...s, collapsed: !s.collapsed } : s,
      ),
    )
  }

  const addNote = (sectionId, note) => {
    const id = `note-${Date.now()}`
    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId ? { ...s, notes: [...s.notes, { id, ...note }] } : s,
      ),
    )
    return id
  }

  const findNote = (noteId) => {
    for (const s of sections) {
      const n = s.notes.find((x) => x.id === noteId)
      if (n) return { section: s, note: n }
    }
    return null
  }

  return { sections, addSection, toggleSection, addNote, findNote }
}