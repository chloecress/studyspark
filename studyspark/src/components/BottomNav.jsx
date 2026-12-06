
const ITEMS = [
  { key: 'home', icon: '🏠', label: 'Home' },
  { key: 'timer', icon: '⏱️', label: 'Timer' },
  { key: 'notes', icon: '📝', label: 'Notes' },
  { key: 'flashcards', icon: '🗂️', label: 'Cards' },
]

export default function BottomNav({ current, onNavigate }) {
  return (
    <nav className="bottom-nav">
      {ITEMS.map((item) => (
        <div
          key={item.key}
          className={`nav-item ${current === item.key ? 'active' : ''}`}
          onClick={() => onNavigate(item.key)}
        >
          <span className="icon">{item.icon}</span>
          {item.label}
        </div>
      ))}
    </nav>
  )
}