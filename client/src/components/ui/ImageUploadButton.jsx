import { useRef, useState } from 'react'
import { X, ImagePlus } from 'lucide-react'

export default function ImageUploadButton({ images, onChange }) {
  const inputRef = useRef(null)
  const [previews, setPreviews] = useState([])

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    const validFiles = files.filter((f) => f.type.startsWith('image/'))
    const newPreviews = validFiles.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }))

    setPreviews((prev) => [...prev, ...newPreviews])
    onChange?.([...images, ...validFiles])

    if (inputRef.current) inputRef.current.value = ''
  }

  const handleRemove = (index) => {
    const removed = previews[index]
    if (removed?.url) URL.revokeObjectURL(removed.url)

    setPreviews((prev) => prev.filter((_, i) => i !== index))
    onChange?.(images.filter((_, i) => i !== index))
  }

  const handleClick = () => inputRef.current?.click()

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Preview grid */}
      {previews.length > 0 && (
        <div className="mb-3 grid grid-cols-4 gap-2">
          {previews.map((preview, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-md">
              <img
                src={preview.url}
                alt="Preview"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => handleRemove(index)}
                className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity group-hover:opacity-100"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-border px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-text-primary"
      >
        <ImagePlus className="h-4 w-4" />
        Add Images
      </button>
    </div>
  )
}
