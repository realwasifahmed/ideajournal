import { useRef, useState } from 'react'
import { Upload, X, ImageIcon } from 'lucide-react'
import Button from './Button'

export default function ImageUpload({
  label = 'Cover Image',
  onChange,
  error,
}) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [file, setFile] = useState(null)

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0]
    if (!selected) return

    if (!selected.type.startsWith('image/')) {
      return
    }

    setFile(selected)
    onChange?.(selected)

    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result)
    reader.readAsDataURL(selected)
  }

  const handleRemove = () => {
    setFile(null)
    setPreview(null)
    onChange?.(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleClick = () => {
    inputRef.current?.click()
  }

  return (
    <div className="w-full">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-text-secondary">
          {label}
        </label>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      {preview ? (
        <div className="relative overflow-hidden rounded-lg border border-border">
          <img
            src={preview}
            alt="Cover preview"
            className="aspect-[16/10] w-full object-cover"
          />
          <div className="absolute bottom-2 right-2 flex gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={handleClick}
              className="h-8 px-3 py-1 text-xs"
            >
              Change
            </Button>
            <Button
              type="button"
              variant="danger"
              onClick={handleRemove}
              className="h-8 px-3 py-1 text-xs"
            >
              <X className="mr-1 h-3.5 w-3.5" />
              Remove
            </Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed bg-slate-50 py-10 transition-colors hover:border-slate-400 hover:bg-slate-100 ${error ? 'border-danger' : 'border-slate-300'}`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
            <ImageIcon className="h-5 w-5 text-text-tertiary" />
          </div>
          <div className="text-sm text-text-secondary">
            <span className="font-medium text-brand">Click to upload</span>{' '}
            or drag and drop
          </div>
          <p className="text-xs text-text-tertiary">
            JPEG, PNG, WebP up to 5MB
          </p>
        </button>
      )}

      {error && <p className="mt-1.5 text-xs text-danger">{error}</p>}
    </div>
  )
}
