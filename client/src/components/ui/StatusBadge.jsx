const statusStyles = {
  active: 'bg-emerald-50 text-emerald-700',
  researching: 'bg-blue-50 text-blue-700',
  paused: 'bg-amber-50 text-amber-700',
  dropped: 'bg-slate-100 text-slate-600',
}

export default function StatusBadge({ status }) {
  const label = status.charAt(0).toUpperCase() + status.slice(1)
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${statusStyles[status] || statusStyles.active}`}
    >
      {label}
    </span>
  )
}
