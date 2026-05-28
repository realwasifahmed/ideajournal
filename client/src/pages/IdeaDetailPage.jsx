import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useIdeaStore from '../store/ideaStore'
import StatusBadge from '../components/ui/StatusBadge'
import TipTapContent from '../components/editor/TipTapContent'
import Timeline from '../components/timeline/Timeline'
import Button from '../components/ui/Button'
import TipTapEditor from '../components/editor/TipTapEditor'
import { ArrowLeft, Pencil, Trash2, RotateCcw, AlertCircle, ImageOff, X } from 'lucide-react'
import { useIdeaDetailTour } from '../components/onboarding/OnboardingTour'

function formatDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export default function IdeaDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const {
    currentIdea,
    updates,
    isLoading,
    error,
    fetchIdea,
    fetchUpdates,
    deleteIdea,
    dropIdea,
    undropIdea,
    deleteUpdate,
    clearError,
  } = useIdeaStore()

  useEffect(() => {
    if (slug) {
      fetchIdea(slug)
    }
    return () => clearError()
  }, [slug, fetchIdea, clearError])

  const startIdeaDetailTour = useIdeaDetailTour()

  useEffect(() => {
    if (currentIdea?._id) {
      fetchUpdates(currentIdea._id)
    }
  }, [currentIdea?._id, fetchUpdates])

  useEffect(() => {
    if (currentIdea && !isLoading) {
      startIdeaDetailTour()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdea])

  const handleDelete = async () => {
    if (!window.confirm('Are you sure? This will permanently delete the idea and all its updates.')) return
    await deleteIdea(currentIdea._id)
    navigate('/', { replace: true })
  }

  const [dropModalOpen, setDropModalOpen] = useState(false)
  const [dropReason, setDropReason] = useState({ type: 'doc', content: [{ type: 'paragraph' }] })
  const [dropError, setDropError] = useState('')

  const handleDropClick = () => {
    setDropModalOpen(true)
    setDropReason({ type: 'doc', content: [{ type: 'paragraph' }] })
    setDropError('')
  }

  const handleDropConfirm = async () => {
    const hasText = dropReason.content?.some((node) =>
      node.content?.some((child) => child.text?.trim().length > 0)
    )
    if (!hasText) {
      setDropError('Please provide a reason for archiving this idea.')
      return
    }
    await dropIdea(currentIdea._id, dropReason)
    setDropModalOpen(false)
  }

  const [reviveModalOpen, setReviveModalOpen] = useState(false)
  const [reviveReason, setReviveReason] = useState({ type: 'doc', content: [{ type: 'paragraph' }] })
  const [reviveError, setReviveError] = useState('')

  const handleUndropClick = () => {
    setReviveModalOpen(true)
    setReviveReason({ type: 'doc', content: [{ type: 'paragraph' }] })
    setReviveError('')
  }

  const handleUndropConfirm = async () => {
    const hasText = reviveReason.content?.some((node) =>
      node.content?.some((child) => child.text?.trim().length > 0)
    )
    if (!hasText) {
      setReviveError('Please provide a reason for reviving this idea.')
      return
    }
    await undropIdea(currentIdea._id, reviveReason)
    setReviveModalOpen(false)
  }

  const handleEdit = () => {
    navigate(`/ideas/${slug}/edit`)
  }

  const handleAddUpdate = () => {
    navigate(`/ideas/${slug}/updates/new`)
  }

  const handleEditUpdate = (update) => {
    navigate(`/ideas/${slug}/updates/${update._id}/edit`)
  }

  const handleDeleteUpdate = async (updateId) => {
    if (!window.confirm('Delete this update?')) return
    await deleteUpdate(updateId)
  }

  if (isLoading && !currentIdea) {
    return (
      <div className="mx-auto max-w-[720px]">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="h-4 w-1/4 rounded bg-slate-200" />
          <div className="h-40 rounded bg-slate-200" />
        </div>
      </div>
    )
  }

  if (!currentIdea) {
    return (
      <div className="mx-auto max-w-[720px] text-center py-16">
        <p className="text-text-secondary">Idea not found.</p>
        <Button onClick={() => navigate('/')} className="mt-4">
          Back to Dashboard
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[720px]">
      {/* Back button */}
      <button
        onClick={() => navigate('/')}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </button>

      {/* Error */}
      {error && (
        <div className="mb-6 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge status={currentIdea.status} />
          <span className="text-xs font-medium uppercase tracking-wide text-text-tertiary">
            {currentIdea.category}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-text-primary">
          {currentIdea.title}
        </h1>
        <p className="mt-1 text-xs text-text-tertiary">
          Created {formatDate(currentIdea.createdAt)} · Updated {formatDate(currentIdea.updatedAt)}
        </p>
      </div>

      {/* Drop Banner */}
      {currentIdea.status === 'dropped' && (
        <div className="mb-6 rounded-md border border-dropped bg-slate-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">
                Dropped on {formatDate(currentIdea.droppedAt)}
              </p>
              {currentIdea.dropReason && (
                <div className="mt-2">
                  <TipTapContent content={currentIdea.dropReason} />
                </div>
              )}
            </div>
            <Button variant="secondary" onClick={handleUndropClick}>
              <RotateCcw className="mr-1.5 h-4 w-4" />
              Revive
            </Button>
          </div>
        </div>
      )}

      {/* Cover Image */}
      {currentIdea.coverImage ? (
        <div className="mb-6 overflow-hidden rounded-lg">
          <img
            src={currentIdea.coverImage}
            alt={currentIdea.title}
            className="aspect-[16/10] w-full object-cover"
          />
        </div>
      ) : (
        <div className="mb-6 flex aspect-[16/10] w-full items-center justify-center rounded-lg bg-slate-100">
          <ImageOff className="h-8 w-8 text-slate-300" />
        </div>
      )}

      {/* Description */}
      {currentIdea.description && (
        <div className="mb-6" data-tour="idea-description">
          <TipTapContent content={currentIdea.description} />
        </div>
      )}

      {/* Tags */}
      {currentIdea.tags && currentIdea.tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2">
          {currentIdea.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Custom Fields */}
      {currentIdea.metadata && Object.keys(currentIdea.metadata).length > 0 && (
        <div className="mb-8 rounded-md border border-border bg-surface p-4">
          <h3 className="mb-3 text-sm font-medium text-text-secondary">Custom Fields</h3>
          <dl className="space-y-2">
            {Object.entries(currentIdea.metadata).map(([key, value]) => (
              <div key={key} className="flex gap-3">
                <dt className="w-1/3 shrink-0 text-xs font-medium uppercase tracking-wide text-text-tertiary">
                  {key}
                </dt>
                <dd className="text-sm text-text-primary">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {/* Actions */}
      <div className="mb-10 flex flex-wrap items-center gap-3" data-tour="edit-idea-btn">
        <Button onClick={handleEdit}>
          <Pencil className="mr-1.5 h-4 w-4" />
          Edit Idea
        </Button>
        {currentIdea.status !== 'dropped' ? (
          <Button variant="secondary" onClick={handleDropClick} data-tour="archive-btn">
            Archive
          </Button>
        ) : null}
        <Button variant="danger" onClick={handleDelete}>
          <Trash2 className="mr-1.5 h-4 w-4" />
          Delete
          </Button>
      </div>

      {/* Timeline */}
      <div data-tour="timeline">
        <Timeline
        updates={updates}
        ideaCreatedAt={currentIdea.createdAt}
        onAddUpdate={handleAddUpdate}
        onEditUpdate={handleEditUpdate}
        onDeleteUpdate={handleDeleteUpdate}
      />
      </div>

      {/* Drop Modal */}
      {dropModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-md border border-border bg-surface p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Archive Idea</h2>
              <button
                onClick={() => setDropModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded text-text-tertiary hover:bg-slate-100 hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-sm text-text-secondary">
              Why are you archiving <strong className="text-text-primary">{currentIdea.title}</strong>? This helps you remember why you paused on this idea.
            </p>
            <div className="mb-4">
              <TipTapEditor
                content={dropReason}
                onChange={setDropReason}
                placeholder="e.g., Market too saturated, pivoted to different idea, lack of time..."
                error={dropError}
              />
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button variant="secondary" onClick={() => setDropModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleDropConfirm} isLoading={isLoading}>
                Archive Idea
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Revive Modal */}
      {reviveModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-md border border-border bg-surface p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Revive Idea</h2>
              <button
                onClick={() => setReviveModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded text-text-tertiary hover:bg-slate-100 hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mb-4 text-sm text-text-secondary">
              Why are you reviving <strong className="text-text-primary">{currentIdea.title}</strong>? Document what changed to make this idea viable again.
            </p>
            <div className="mb-4">
              <TipTapEditor
                content={reviveReason}
                onChange={setReviveReason}
                placeholder="e.g., New market opportunity, found a co-founder, customer validation..."
                error={reviveError}
              />
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button variant="secondary" onClick={() => setReviveModalOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleUndropConfirm} isLoading={isLoading}>
                Revive Idea
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
