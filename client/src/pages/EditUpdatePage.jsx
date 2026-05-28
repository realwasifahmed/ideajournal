import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useIdeaStore from '../store/ideaStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import TipTapEditor from '../components/editor/TipTapEditor'
import ImageUploadButton from '../components/ui/ImageUploadButton'
import { ArrowLeft, AlertCircle, X } from 'lucide-react'

function isEmptyContent(json) {
  if (!json || !json.content) return true
  return !json.content.some((node) => {
    if (node.type === 'paragraph' && (!node.content || node.content.length === 0)) return false
    if (node.content) {
      return node.content.some((child) => child.text && child.text.trim().length > 0)
    }
    return false
  })
}

export default function EditUpdatePage() {
  const { slug, updateId } = useParams()
  const navigate = useNavigate()
  const { currentIdea, updates, updateUpdate, fetchUpdates, isLoading, error, clearError } = useIdeaStore()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState({ type: 'doc', content: [{ type: 'paragraph' }] })
  const [newImages, setNewImages] = useState([])
  const [existingImages, setExistingImages] = useState([])
  const [removedImages, setRemovedImages] = useState([])
  const [errors, setErrors] = useState({})

  // Load update data
  useEffect(() => {
    if (updateId && updates.length > 0) {
      const update = updates.find((u) => u._id === updateId)
      if (update) {
        setTitle(update.title)
        setContent(update.content)
        setExistingImages(update.images || [])
      }
    }
  }, [updateId, updates])

  // Fetch updates if not loaded
  useEffect(() => {
    if (currentIdea?._id && updates.length === 0) {
      fetchUpdates(currentIdea._id)
    }
  }, [currentIdea?._id, updates.length, fetchUpdates])

  const validate = () => {
    const next = {}
    if (!title.trim()) next.title = 'Title is required'
    if (isEmptyContent(content)) next.content = 'Content is required'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleRemoveExistingImage = (index) => {
    const removed = existingImages[index]
    setRemovedImages((prev) => [...prev, removed])
    setExistingImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    if (!validate()) return

    const formData = new FormData()
    formData.append('title', title.trim())
    formData.append('content', JSON.stringify(content))

    if (removedImages.length > 0) {
      formData.append('removedImages', JSON.stringify(removedImages))
    }

    newImages.forEach((file) => {
      formData.append('images', file)
    })

    try {
      await updateUpdate(updateId, formData)
      navigate(`/ideas/${slug}`, { replace: true })
    } catch {
      // error set in store
    }
  }

  // Loading state while finding update
  if (!title && updates.length > 0) {
    const update = updates.find((u) => u._id === updateId)
    if (!update) {
      return (
        <div className="mx-auto max-w-[720px] text-center py-16">
          <p className="text-text-secondary">Update not found.</p>
          <Button onClick={() => navigate(`/ideas/${slug}`)} className="mt-4">
            Back to Idea
          </Button>
        </div>
      )
    }
  }

  return (
    <div className="mx-auto max-w-[720px]">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <button
          onClick={() => navigate(`/ideas/${slug}`)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-slate-100 hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Edit Update
          </h1>
          <p className="text-sm text-text-secondary">
            {currentIdea?.title || 'Modify your research entry'}
          </p>
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="mb-6 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <Input
          label="Title"
          placeholder="e.g., Day 3: Competitor Research"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
            if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }))
          }}
          error={errors.title}
        />

        {/* Content */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-secondary">
            Content
          </label>
          <TipTapEditor
            content={content}
            onChange={(json) => {
              setContent(json)
              if (errors.content) setErrors((prev) => ({ ...prev, content: undefined }))
            }}
            placeholder="Document your findings, insights, or milestones..."
            error={errors.content}
          />
        </div>

        {/* Existing Images */}
        {existingImages.length > 0 && (
          <div>
            <label className="mb-2 block text-sm font-medium text-text-secondary">
              Current Images
            </label>
            <div className="grid grid-cols-4 gap-2">
              {existingImages.map((img, index) => (
                <div key={index} className="group relative aspect-square overflow-hidden rounded-md">
                  <img src={img} alt="" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => handleRemoveExistingImage(index)}
                    className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* New Images */}
        <ImageUploadButton images={newImages} onChange={setNewImages} />

        {/* Actions */}
        <div className="flex items-center gap-3 pt-4">
          <Button type="submit" isLoading={isLoading}>
            Save Changes
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(`/ideas/${slug}`)}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
