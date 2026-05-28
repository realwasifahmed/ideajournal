const tabs = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'researching', label: 'Researching' },
  { key: 'dropped', label: 'Dropped' },
  { key: 'paused', label: 'Paused' },
]

export default function FilterTabs({ active, onChange }) {
  return (
    <div className="inline-flex rounded-md bg-slate-100 p-1">
      {tabs.map((tab) => {
        const isActive = active === tab.key
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`rounded px-3 py-1.5 text-xs font-medium transition-all duration-150 ease-out ${
              isActive
                ? 'bg-surface text-text-primary shadow-sm'
                : 'bg-transparent text-slate-500 hover:bg-slate-200'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
