import { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useIdeaStore from '../store/ideaStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import ImageUpload from '../components/ui/ImageUpload'
import TipTapEditor from '../components/editor/TipTapEditor'
import MetadataEditor from '../components/ideas/MetadataEditor'
import { ArrowLeft, AlertCircle } from 'lucide-react'

const categories = ['SaaS', 'App', 'Service', 'Physical', 'Content', 'Other']

function isEmptyDescription(json) {
  if (!json || !json.content) return true
  const hasText = json.content.some((node) => {
    if (node.type === 'paragraph' && (!node.content || node.content.length === 0)) return false
    if (node.content) {
      return node.content.some((child) => child.text && child.text.trim().length > 0)
    }
    return false
  })
  return !hasText
}

export default function EditIdeaPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { currentIdea, fetchIdea, updateIdea, isLoading, error, clearError } = useIdeaStore()

  const [form, setForm] = useState({
    title: '',
    category: '',
    description: { type: 'doc', content: [{ type: 'paragraph' }] },
    tags: '',
    metadata: {},
  })
  const [coverImage, setCoverImage] = useState(null)
  const [existingCover, setExistingCover] = useState(null)
  const [errors, setErrors] = useState({})
  const [isReady, setIsReady] = useState(false)

  // Load idea data
  useEffect(() => {
    if (slug) {
      fetchIdea(slug)
    }
    return () => clearError()
  }, [slug, fetchIdea, clearError])

  // Populate form when idea loads
  useEffect(() => {
    if (currentIdea) {
      setForm({
        title: currentIdea.title || '',
        category: currentIdea.category || '',
        description: currentIdea.description || { type: 'doc', content: [{ type: 'paragraph' }] },
        tags: (currentIdea.tags || []).join(', '),
        metadata: currentIdea.metadata || {},
      })
      setExistingCover(currentIdea.coverImage || null)
      setIsReady(true)
    }
  }, [currentIdea])

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = () => {
    const next = {}
    if (!form.title.trim()) {
      next.title = 'Title is required'
    }
    if (!form.category) {
      next.category = 'Category is required'
    }
    if (isEmptyDescription(form.description)) {
      next.description = 'Description is required'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    if (!validate()) return

    const formData = new FormData()
    formData.append('title', form.title.trim())
    formData.append('category', form.category)
    formData.append('description', JSON.stringify(form.description))

    const tagsArray = form.tags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
    if (tagsArray.length > 0) {
      formData.append('tags', JSON.stringify(tagsArray))
    }

    if (Object.keys(form.metadata).length > 0) {
      formData.append('metadata', JSON.stringify(form.metadata))
    }

    if (coverImage) {
      formData.append('coverImage', coverImage)
    }

    try {
      const idea = await updateIdea(currentIdea._id, formData)
      navigate(`/ideas/${idea.slug}`, { replace: true })
    } catch {
      // error is set in store
    }
  }

  const handleDescriptionChange = useCallback((json) => {
    setForm((prev) => ({ ...prev, description: json }))
    setErrors((prev) => ({ ...prev, description: undefined }))
  }, [])

  if (!isReady) {
    return (
      <div className="mx-auto max-w-[720px]">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="h-10 rounded bg-slate-200" />
          <div className="h-40 rounded bg-slate-200" />
        </div>
      </div>
    )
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
            Edit Idea
          </h1>
          <p className="text-sm text-text-secondary">
            Update your startup concept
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

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Title */}
        <Input
          label="Title"
          placeholder="Give your idea a name"
          value={form.title}
          onChange={(e) => updateField('title', e.target.value)}
          error={errors.title}
        />

        {/* Category */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-secondary">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => updateField('category', e.target.value)}
            className={`w-full rounded-md border bg-surface px-3 py-2 text-sm text-text-primary transition-all duration-150 focus:outline-none ${
              errors.category
                ? 'border-danger ring-2 ring-red-500/20 focus:border-danger'
                : 'border-border focus:border-brand focus:ring-2 focus:ring-brand/20'
            }`}
          >
            <option value="" disabled>
              Select a category
            </option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && (
            <p className="mt-1.5 text-xs text-danger">{errors.category}</p>
          )}
        </div>

        {/* Cover Image */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-secondary">
            Cover Image
          </label>
          {existingCover && !coverImage ? (
            <div className="relative mb-3 overflow-hidden rounded-lg">
              <img
                src={existingCover}
                alt="Current cover"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="absolute bottom-2 right-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setExistingCover(null)}
                  className="h-8 px-3 py-1 text-xs"
                >
                  Remove
                </Button>
              </div>
            </div>
          ) : (
            <ImageUpload onChange={setCoverImage} />
          )}
        </div>

        {/* Description */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-secondary">
            Description
          </label>
          <TipTapEditor
            content={form.description}
            onChange={handleDescriptionChange}
            placeholder="Describe your idea, the problem it solves, and your vision..."
            error={errors.description}
          />
        </div>

        {/* Tags */}
        <Input
          label="Tags"
          placeholder="AI, SaaS, B2B (comma separated)"
          value={form.tags}
          onChange={(e) => updateField('tags', e.target.value)}
        />

        {/* Custom Fields */}
        <MetadataEditor
          metadata={form.metadata}
          onChange={(metadata) => updateField('metadata', metadata)}
        />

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
