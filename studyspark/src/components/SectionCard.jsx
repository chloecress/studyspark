export default function SectionCard({
  section,
  onToggle,
  onOpenNote,
  onAddNote,
}) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      {/* Section bar — click to collapse/expand */}
      <button
        className="section-bar"
        onClick={onToggle}
        aria-expanded={!section.collapsed}
      >
        <div className="section-bar-left">
          <span className={`chevron ${section.collapsed ? '' : 'open'}`}>
            ▸
          </span>
          <div>
            <span className="label">Section</span>
            <div className="value-sm">{section.title}</div>
          </div>
        </div>
        <span className="badge purple">
          {section.notes.length} {section.notes.length === 1 ? 'note' : 'notes'}
        </span>
      </button>

      {/* Notes list — hidden when collapsed */}
      {!section.collapsed && (
        <div className="section-notes">
          {section.notes.length === 0 && (
            <p className="empty-note">No notes yet. Add one below.</p>
          )}

          {section.notes.map((n) => (
            <div
              key={n.id}
              className="note-item"
              onClick={() => onOpenNote(n.id)}
            >
              <h3>
                {n.icon} {n.title}
              </h3>
              {n.excerpt && <p>{n.excerpt}</p>}
            </div>
          ))}

          <button
            className="add-note-btn"
            onClick={(e) => {
              e.stopPropagation()
              onAddNote(section.id)
            }}
          >
            ＋ Add note to {section.title}
          </button>
        </div>
      )}
    </div>
  )
}