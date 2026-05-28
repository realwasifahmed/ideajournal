import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import Button from '../components/ui/Button'
import { ArrowLeft, Camera, Lock, AlertCircle, Check } from 'lucide-react'
import { useAccountTour } from '../components/onboarding/OnboardingTour'

function getInitials(name, email) {
  if (name) return name.charAt(0).toUpperCase()
  if (email) return email.charAt(0).toUpperCase()
  return 'U'
}

export default function AccountPage() {
  const navigate = useNavigate()
  const { user, updateProfile, isLoading, error, clearError } = useAuthStore()

  const [name, setName] = useState('')
  const [avatarFile, setAvatarFile] = useState(null)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const [success, setSuccess] = useState(false)
  const [nameError, setNameError] = useState('')
  const fileInputRef = useRef(null)
  const startAccountTour = useAccountTour()

  // Populate form from user data
  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setAvatarPreview(user.avatar || null)
    }
  }, [user])

  useEffect(() => {
    if (user && !isLoading) {
      startAccountTour()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const isDirty =
    name !== (user?.name || '') || avatarFile !== null

  const handleAvatarClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setNameError('Please select an image file')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setNameError('Image must be under 5MB')
      return
    }

    setAvatarFile(file)
    setAvatarPreview(URL.createObjectURL(file))
    setNameError('')
    setSuccess(false)
  }

  const handleNameChange = (e) => {
    setName(e.target.value)
    setNameError('')
    setSuccess(false)
    clearError()
  }

  const validate = () => {
    if (name.trim().length > 50) {
      setNameError('Name cannot exceed 50 characters')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    setSuccess(false)
    if (!validate()) return
    if (!isDirty) return

    const formData = new FormData()
    if (name !== (user?.name || '')) {
      formData.append('name', name.trim())
    }
    if (avatarFile) {
      formData.append('avatar', avatarFile)
    }

    try {
      await updateProfile(formData)
      setAvatarFile(null)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch {
      // error is set in store
    }
  }

  const handleCancel = () => {
    setName(user?.name || '')
    setAvatarFile(null)
    setAvatarPreview(user?.avatar || null)
    setNameError('')
    setSuccess(false)
    clearError()
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-[720px]">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="mx-auto h-20 w-20 rounded-full bg-slate-200" />
          <div className="h-10 rounded bg-slate-200" />
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[520px]">
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors hover:bg-slate-100 hover:text-text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Account Settings
          </h1>
          <p className="text-sm text-text-secondary">
            Manage your profile information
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

      {/* Success Banner */}
      {success && (
        <div className="mb-6 flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          <Check className="h-4 w-4 shrink-0" />
          <span>Profile updated successfully</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Avatar */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handleAvatarClick}
            data-tour="avatar-upload"
            className="group relative h-20 w-20 overflow-hidden rounded-full focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
          >
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-brand text-2xl font-medium text-white">
                {getInitials(user?.name, user?.email)}
              </div>
            )}
            {/* Hover overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
              <Camera className="h-6 w-6 text-white" />
            </div>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={handleAvatarClick}
            className="text-sm font-medium text-brand transition-colors hover:text-brand/80"
          >
            Change Avatar
          </button>
        </div>

        {/* Name */}
        <div data-tour="name-input">
          <label className="mb-1.5 block text-sm font-medium text-text-secondary">
            Display Name
          </label>
          <input
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Your name"
            className={`w-full rounded-md border bg-surface px-3 py-2 text-sm text-text-primary transition-all duration-150 placeholder-text-tertiary focus:outline-none ${
              nameError
                ? 'border-danger ring-2 ring-red-500/20 focus:border-danger'
                : 'border-border focus:border-brand focus:ring-2 focus:ring-brand/20'
            }`}
          />
          {nameError && (
            <p className="mt-1.5 text-xs text-danger">{nameError}</p>
          )}
        </div>

        {/* Email (disabled) */}
        <div>
          <label className="mb-1.5 block text-sm font-medium text-text-secondary">
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="w-full cursor-not-allowed rounded-md border border-border bg-slate-50 px-3 py-2 pr-10 text-sm text-text-tertiary focus:outline-none"
            />
            <Lock className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          </div>
          <p className="mt-1.5 text-xs text-text-tertiary">
            Email cannot be changed
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" isLoading={isLoading} disabled={!isDirty}>
            Save Changes
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={handleCancel}
            disabled={!isDirty}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
