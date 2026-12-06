import { useState } from 'react'
import { flashcards } from '../data/flashcards'

export default function FlashcardsScreen() {
  const [index, setIndex] = useState(0)
  const [showingFront, setShowingFront] = useState(true)

  const card = flashcards[index]
  const flip = () => setShowingFront((s) => !s)
  const next = () => {
    setIndex((i) => (i + 1) % flashcards.length)
    setShowingFront(true)
  }

  return (
    <>
      <div className="card" style={{ textAlign: 'center' }}>
        <span className="label">Biochemistry Deck</span>
        <div className="value">{index + 1} <span style={{ color: 'var(--gray-400)', fontWeight: 500 }}>/ {flashcards.length}</span></div>
      </div>

      <div className="flashcard" onClick={flip}>
        {showingFront ? card.front : card.back}
      </div>

      <button className="btn-primary" onClick={next}>NEXT CARD →</button>
    </>
  )
}