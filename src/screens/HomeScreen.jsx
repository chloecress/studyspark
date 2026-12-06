import { MODES, formatTime } from '../hooks/useTimerStore'

const STATUS_LABEL = {
  idle: 'Ready',
  running: 'In progress',
  paused: 'Paused',
  done: 'Complete',
}

export default function HomeScreen({ sections, timer, onNavigate, onOpenNote }) {
  const recentNotes = sections
    .flatMap((s) => s.notes.map((n) => ({ ...n, sectionTitle: s.title })))
    .slice(-3)
    .reverse()

  return (
    <>
      {/* ---- Live timer card → tap to open Timer ---- */}
      <div
        className="card hero timer-home"
        role="button"
        tabIndex={0}
        onClick={() => onNavigate('timer')}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onNavigate('timer')}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="label">Current Session</span>
          <span className={`badge ${timer.status === 'running' ? 'green' : timer.status === 'done' ? 'purple' : ''}`}>
            {STATUS_LABEL[timer.status]}
          </span>
        </div>
        <div className="value-sm" style={{ marginTop: 4 }}>
          {MODES[timer.mode].label} · {timer.subject}
        </div>
        <div className="value" style={{ marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
          {formatTime(timer.remaining)}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <button
            className="btn-primary"
            style={{ padding: '10px 14px', fontSize: '0.8125rem' }}
            onClick={(e) => { e.stopPropagation(); timer.toggle() }}
          >
            {timer.running ? 'Pause' : 'Start'}
          </button>
          <button
            className="icon-btn"
            style={{ width: 'auto', padding: '0 14px', borderRadius: 999 }}
            onClick={(e) => { e.stopPropagation(); timer.reset() }}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="row">
        <div className="card">
          <span className="label">Today</span>
          <div className="value">2.5h</div>
          <div className="sub">+15% vs last week</div>
        </div>
        <div className="card">
          <span className="label">Streak</span>
          <div className="value">12d</div>
          <div className="sub">Keep going!</div>
        </div>
      </div>

      <div className="section-head">
        <h2>Recent Notes</h2>
        <a onClick={() => onNavigate('notes')}>View All</a>
      </div>
      {recentNotes.length === 0 && (
        <div className="card" style={{ textAlign: 'center' }}>
          <p className="empty-note">No notes yet. Create one in the Notes tab.</p>
        </div>
      )}
      {recentNotes.map((n) => (
        <div key={n.id} className="note-item" onClick={() => onOpenNote(n.id)}>
          <h3>{n.icon} {n.title}</h3>
          {n.excerpt && <p>{n.excerpt}</p>}
        </div>
      ))}

      <div className="section-head">
        <h2>Flashcards</h2>
        <a onClick={() => onNavigate('flashcards')}>Review</a>
      </div>
      <div className="card">
        <span className="label">Biochemistry · 12 cards</span>
        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
          <span className="badge green">8 Mastered</span>
          <span className="badge red">2 Due</span>
        </div>
      </div>
    </>
  )
}