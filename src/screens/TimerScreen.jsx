import { MODES, SUBJECTS, formatTime } from '../hooks/useTimerStore'

const MODE_KEYS = ['focus', 'short', 'long']

export default function TimerScreen({ timer }) {
  const {
    mode, subject, soundOn, autoAdvance, remaining, running, status,
    completedSessions, setSubject, setSoundOn, setAutoAdvance,
    toggle, reset, changeMode,
  } = timer

  return (
    <>
      {/* Big display */}
      <div className="card hero" style={{ textAlign: 'center' }}>
        <span className="label">{MODES[mode].label}</span>
        <div className="value">{formatTime(remaining)}</div>
        <div className="badge purple" style={{ marginTop: 8 }}>{subject}</div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--gray-500)', marginTop: 6 }}>
          {completedSessions} focus session{completedSessions === 1 ? '' : 's'} completed today
        </div>
      </div>

      {/* Mode selector */}
      <div className="card">
        <span className="label">Mode</span>
        <div className="options">
          {MODE_KEYS.map((key) => (
            <span
              key={key}
              className={`opt ${mode === key ? 'selected' : ''}`}
              onClick={() => changeMode(key)}
            >
              {MODES[key].label}
            </span>
          ))}
        </div>

        <span className="label">Subject</span>
        <div className="options">
          {SUBJECTS.map((s) => (
            <span
              key={s}
              className={`opt ${subject === s ? 'selected' : ''}`}
              onClick={() => setSubject(s)}
            >
              {s}
            </span>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={soundOn}
            onChange={(e) => setSoundOn(e.target.checked)}
          />
          <span style={{ fontSize: '0.875rem' }}>Play chime when timer ends</span>
        </label>

        <label style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={autoAdvance}
            onChange={(e) => setAutoAdvance(e.target.checked)}
          />
          <span style={{ fontSize: '0.875rem' }}>Auto-advance focus → break</span>
        </label>
      </div>

      {/* Controls */}
      <button
        className={`btn-primary ${running ? 'running' : ''}`}
        onClick={toggle}
      >
        {running ? 'PAUSE' : status === 'done' ? 'RESTART' : 'START'}
      </button>

      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <button
          className="icon-btn"
          style={{ flex: 1, width: 'auto', borderRadius: 999, padding: '12px 0' }}
          onClick={() => reset()}
        >
          Reset
        </button>
        <button
          className="icon-btn"
          style={{ flex: 1, width: 'auto', borderRadius: 999, padding: '12px 0' }}
          onClick={() => changeMode('focus')}
        >
          Back to Focus
        </button>
      </div>
    </>
  )
}