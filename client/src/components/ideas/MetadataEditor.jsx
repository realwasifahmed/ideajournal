import { useState, useEffect } from 'react'
import { X, Plus } from 'lucide-react'
import Button from '../ui/Button'

export default function MetadataEditor({ metadata = {}, onChange }) {
  const [fields, setFields] = useState(() =>
    Object.entries(metadata).map(([key, value]) => ({ key, value }))
  )

  // Sync fields when metadata prop changes (for edit mode)
  useEffect(() => {
    const entries = Object.entries(metadata)
    if (entries.length > 0) {
      setFields(entries.map(([key, value]) => ({ key, value })))
    }
  }, [])

  useEffect(() => {
    const result = {}
    for (const field of fields) {
      if (field.key.trim() !== '') {
        result[field.key.trim()] = field.value
      }
    }
    onChange?.(result)
  }, [fields])

  const addField = () => {
    setFields((prev) => [...prev, { key: '', value: '' }])
  }

  const removeField = (index) => {
    setFields((prev) => prev.filter((_, i) => i !== index))
  }

  const updateKey = (index, newKey) => {
    setFields((prev) =>
      prev.map((f, i) => (i === index ? { ...f, key: newKey } : f))
    )
  }

  const updateValue = (index, newValue) => {
    setFields((prev) =>
      prev.map((f, i) => (i === index ? { ...f, value: newValue } : f))
    )
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-text-secondary">
          Custom Fields
        </label>
        <Button
          type="button"
          variant="ghost"
          onClick={addField}
          className="h-8 px-2 py-1 text-xs"
        >
          <Plus className="mr-1 h-3.5 w-3.5" />
          Add Field
        </Button>
      </div>

      {fields.length === 0 && (
        <p className="text-sm text-text-tertiary">
          No custom fields. Click "Add Field" to add metadata.
        </p>
      )}

      {fields.map((field, index) => (
        <div key={index} className="flex items-start gap-2">
          <input
            type="text"
            placeholder="Field name"
            value={field.key}
            onChange={(e) => updateKey(index, e.target.value)}
            className="w-1/3 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-tertiary transition-all duration-150 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <input
            type="text"
            placeholder="Value"
            value={field.value}
            onChange={(e) => updateValue(index, e.target.value)}
            className="flex-1 rounded-md border border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder-text-tertiary transition-all duration-150 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
          <button
            type="button"
            onClick={() => removeField(index)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-text-tertiary transition-colors hover:bg-red-50 hover:text-danger"
            title="Remove field"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
