import { useNavigate } from 'react-router-dom'
import StatusBadge from '../ui/StatusBadge'
import { ImageOff, MessageSquare } from 'lucide-react'

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function IdeaCard({ idea }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/ideas/${idea.slug}`)
  }

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer rounded-md border border-border bg-surface p-6 shadow-sm transition-all duration-150 ease-out hover:-translate-y-px hover:border-slate-300 hover:shadow-md"
    >
      {/* Top row: status + category */}
      <div className="flex items-center justify-between">
        <StatusBadge status={idea.status} />
        <span className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
          {idea.category}
        </span>
      </div>

      {/* Cover image */}
      {idea.coverImage ? (
        <div className="mt-4 overflow-hidden rounded-lg">
          <img
            src={idea.coverImage}
            alt={idea.title}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      ) : (
        <div className="mt-4 flex aspect-[16/10] w-full items-center justify-center rounded-lg bg-slate-100">
          <ImageOff className="h-6 w-6 text-slate-300" />
        </div>
      )}

      {/* Title */}
      <h3 className="mt-4 text-lg font-semibold leading-tight text-text-primary">
        {idea.title}
      </h3>

      {/* Bottom row: last updated + update count */}
      <div className="mt-3 flex items-center justify-between text-xs text-text-tertiary">
        <span>Updated {formatDate(idea.updatedAt)}</span>
        {idea.updatesCount > 0 && (
          <span className="inline-flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" />
            {idea.updatesCount}
          </span>
        )}
      </div>
    </div>
  )
}
