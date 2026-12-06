import SectionCard from '../components/SectionCard'

export default function NotesScreen({
  sections,
  onAddSection,
  onToggleSection,
  onAddNote,
  onOpenNote,
}) {
  return (
    <>
      <div
        className="section-head"
        style={{ marginTop: 4 }}
      >
        <h2>My Sections</h2>
        <a onClick={onAddSection}>＋ New Section</a>
      </div>

      {sections.map((section) => (
        <SectionCard
          key={section.id}
          section={section}
          onToggle={() => onToggleSection(section.id)}
          onAddNote={onAddNote}
          onOpenNote={onOpenNote}
        />
      ))}

      {sections.length === 0 && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p className="empty-note">
            No sections yet. Tap “＋ New Section” to start organizing.
          </p>
        </div>
      )}
    </>
  )
}