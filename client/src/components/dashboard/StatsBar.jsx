const statItems = [
  { key: 'total', label: 'Total Ideas' },
  { key: 'active', label: 'Active' },
  { key: 'researching', label: 'Researching' },
  { key: 'dropped', label: 'Dropped' },
  { key: 'paused', label: 'Paused' },
]

export default function StatsBar({ stats }) {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {statItems.map((item, index) => (
        <div key={item.key} className="flex items-center gap-6">
          <div className="flex flex-col">
            <span className="text-2xl font-semibold leading-none text-text-primary">
              {stats[item.key] ?? 0}
            </span>
            <span className="mt-1 text-xs font-medium uppercase tracking-widest text-text-tertiary">
              {item.label}
            </span>
          </div>
          {index < statItems.length - 1 && (
            <div className="hidden h-6 w-px bg-border sm:block" />
          )}
        </div>
      ))}
    </div>
  )
}
