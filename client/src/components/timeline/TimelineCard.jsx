import TipTapContent from '../editor/TipTapContent'
import { Pencil, Trash2 } from 'lucide-react'

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function TimelineCard({ update, onEdit, onDelete }) {
  return (
    <div className="relative ml-12 rounded-md border border-border bg-surface p-4 shadow-sm">
      {/* Dot on the line */}
      <div className="absolute -left-[38px] top-5 h-2.5 w-2.5 rounded-full bg-brand ring-2 ring-white" />

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          {update.isSystem && (
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
              update.systemType === 'archived'
                ? 'bg-slate-200 text-slate-700'
                : update.systemType === 'revived'
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-slate-200 text-slate-700'
            }`}>
              {update.systemType === 'archived' ? 'Archived' : 'Revived'}
            </span>
          )}
          <h4 className="text-sm font-semibold text-text-primary">
            {update.title}
          </h4>
          <span className="mt-0.5 block text-xs text-text-tertiary">
            {formatDate(update.createdAt)}
          </span>
        </div>
        {!update.isSystem && (
          <div className="flex items-center gap-1">
            <button
              onClick={onEdit}
              className="flex h-7 w-7 items-center justify-center rounded text-text-tertiary transition-colors hover:bg-slate-100 hover:text-text-primary"
              title="Edit update"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={onDelete}
              className="flex h-7 w-7 items-center justify-center rounded text-text-tertiary transition-colors hover:bg-red-50 hover:text-danger"
              title="Delete update"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {update.content && (
        <div className="mt-3">
          <TipTapContent content={update.content} />
        </div>
      )}

      {/* Embeds */}
      {update.embeds && update.embeds.length > 0 && (
        <div className="mt-3 space-y-2">
          {update.embeds.map((embed, idx) => (
            <a
              key={idx}
              href={embed.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-3 rounded-md border border-border bg-slate-50 p-3 transition-colors hover:bg-slate-100"
            >
              {embed.image && (
                <img
                  src={embed.image}
                  alt={embed.title || ''}
                  className="h-16 w-16 shrink-0 rounded object-cover"
                />
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-text-primary">
                  {embed.title || embed.url}
                </p>
                {embed.description && (
                  <p className="mt-0.5 line-clamp-2 text-xs text-text-secondary">
                    {embed.description}
                  </p>
                )}
                {embed.siteName && (
                  <p className="mt-1 text-xs text-text-tertiary">{embed.siteName}</p>
                )}
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Images */}
      {update.images && update.images.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {update.images.map((img, idx) => (
            <img
              key={idx}
              src={img}
              alt="Update"
              className="aspect-square rounded-md object-cover"
            />
          ))}
        </div>
      )}
    </div>
  )
}
