import TimelineCard from './TimelineCard'
import Button from '../ui/Button'
import { Plus } from 'lucide-react'

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function Timeline({ updates, ideaCreatedAt, onAddUpdate, onEditUpdate, onDeleteUpdate }) {
  return (
    <div className="relative">
      {/* Section Header */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text-primary">Updates</h2>
        <Button onClick={onAddUpdate} data-tour="post-update-btn">
          <Plus className="mr-1.5 h-4 w-4" />
          Post Update
        </Button>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[11px] top-0 h-full w-px bg-border" />

        {/* Updates */}
        <div className="space-y-6">
          {updates.length === 0 ? (
            <div className="ml-12 rounded-md border border-dashed border-border bg-slate-50 py-8 text-center">
              <p className="text-sm text-text-tertiary">No updates yet.</p>
              <p className="mt-1 text-xs text-text-tertiary">
                Click "Post Update" to add your first research entry.
              </p>
            </div>
          ) : (
            updates.map((update) => (
              <TimelineCard
                key={update._id}
                update={update}
                onEdit={() => onEditUpdate(update)}
                onDelete={() => onDeleteUpdate(update._id)}
              />
            ))
          )}
        </div>

        {/* Bottom anchor */}
        <div className="relative mt-6">
          <div className="absolute -left-[38px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-border ring-2 ring-white" />
          <p className="ml-12 text-xs text-text-tertiary">
            Idea created on {formatDate(ideaCreatedAt)}
          </p>
        </div>
      </div>
    </div>
  )
}
