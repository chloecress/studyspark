export default function OptionPills({ options, selected, onChange }) {
  return (
    <div className="options">
      {options.map((opt) => (
        <span
          key={opt.value}
          className={`opt ${selected === opt.value ? 'selected' : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </span>
      ))}
    </div>
  )
}
