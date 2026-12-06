import { useState } from 'react'
import BottomNav from './components/BottomNav'
import HomeScreen from './screens/HomeScreen'
import TimerScreen from './screens/TimerScreen'
import NotesScreen from './screens/NotesScreen'
import FlashcardsScreen from './screens/FlashcardsScreen'
import NoteViewerScreen from './screens/NoteViewerScreen'
import { useNotesStore } from './hooks/useNotesStore'
import { useTimerStore } from './hooks/useTimerStore'

const TITLES = {
  home: 'StudySpark',
  timer: 'Timer',
  notes: 'Notes',
  flashcards: 'Flashcards',
  viewer: 'Note Viewer',
}

export default function App() {
  const [screen, setScreen] = useState('home')
  const [activeNoteId, setActiveNoteId] = useState(null)
  const { sections, addSection, toggleSection, addNote, findNote } =
    useNotesStore()

  const timer = useTimerStore()

  const openNote = (id) => {
    setActiveNoteId(id)
    setScreen('viewer')
  }

  const navigate = (key) => {
    if (key !== 'viewer') setScreen(key)
  }

  // When a note's "Add note" is clicked, create a blank note, then open it
  const handleAddNote = (sectionId) => {
    const id = addNote(sectionId, {
      icon: '📝',
      title: 'Untitled note',
      excerpt: 'Tap to edit',
      body: null,
    })
    openNote(id)
  }

  const activeNote = findNote(activeNoteId)?.note ?? null

  const screens = {
    home: (
  <HomeScreen
    sections={sections}
    timer = {timer}
    onNavigate={navigate}
    onOpenNote={openNote}
  />
),
    timer: <TimerScreen timer = {timer} />,
    notes: (
      <NotesScreen
        sections={sections}
        onAddSection={addSection}
        onToggleSection={toggleSection}
        onAddNote={handleAddNote}
        onOpenNote={openNote}
      />
    ),
    flashcards: <FlashcardsScreen />,
    viewer: (
      <NoteViewerScreen note={activeNote} onBack={() => setScreen('notes')} />
    ),
  }

  const navCurrent = screen === 'viewer' ? 'notes' : screen

  return (
    <div className="phone">
      <header className="phone-header">
        <h1>{TITLES[screen]}</h1>
      </header>
      <main className="phone-body">{screens[screen]}</main>
      <BottomNav current={navCurrent} onNavigate={navigate} />
    </div>
  )
}