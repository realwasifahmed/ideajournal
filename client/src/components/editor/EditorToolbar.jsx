import { useState, useRef, useEffect } from 'react'
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Quote,
  Link,
  Image,
  Video,
  Table,
  Highlighter,
  Palette,
  Undo,
  Redo,
  X,
  Trash2,
  ChevronDown,
} from 'lucide-react'

const toolbarButton =
  'inline-flex h-8 w-8 items-center justify-center rounded text-text-secondary transition-colors hover:bg-slate-100 hover:text-text-primary'

const toolbarButtonActive = 'bg-slate-200 text-text-primary'

const colors = [
  { name: 'Default', value: null },
  { name: 'Purple', value: '#958DF1' },
  { name: 'Red', value: '#F98181' },
  { name: 'Orange', value: '#FBBC88' },
  { name: 'Yellow', value: '#FAF594' },
  { name: 'Green', value: '#70CFF8' },
  { name: 'Blue', value: '#94FADB' },
  { name: 'Pink', value: '#B9F18D' },
]

const highlightColors = [
  { name: 'Yellow', value: '#FAF594' },
  { name: 'Red', value: '#F98181' },
  { name: 'Green', value: '#B9F18D' },
  { name: 'Blue', value: '#70CFF8' },
  { name: 'Purple', value: '#958DF1' },
  { name: 'None', value: null },
]

function Popover({ isOpen, onClose, children, width = 'w-80' }) {
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      ref={ref}
      className={`absolute left-0 top-full z-50 mt-1 ${width} rounded-md border border-border bg-surface p-3 shadow-lg`}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  )
}

function LinkPopover({ editor, isOpen, onClose }) {
  const [url, setUrl] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen && editor) {
      const existing = editor.getAttributes('link').href
      setUrl(existing || '')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen, editor])

  if (!editor) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (url.trim()) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: url.trim() }).run()
    }
    onClose()
  }

  const handleRemove = (e) => {
    e.preventDefault()
    e.stopPropagation()
    editor.chain().focus().extendMarkRange('link').unsetLink().run()
    onClose()
  }

  const isLinkActive = editor.isActive('link')

  return (
    <Popover isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">
            {isLinkActive ? 'Edit Link' : 'Add Link'}
          </span>
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="flex h-5 w-5 items-center justify-center rounded text-text-tertiary hover:bg-slate-100">
            <X className="h-3 w-3" />
          </button>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm text-text-primary placeholder-text-tertiary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); handleSubmit(e) } }}
        />
        <div className="flex items-center justify-between">
          {isLinkActive && (
            <button type="button" onClick={handleRemove} className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-danger hover:bg-red-50">
              <Trash2 className="h-3 w-3" /> Remove
            </button>
          )}
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="rounded px-2.5 py-1 text-xs font-medium text-text-secondary hover:bg-slate-100">Cancel</button>
            <button type="submit" disabled={!url.trim()} className="rounded bg-brand px-2.5 py-1 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50">
              {isLinkActive ? 'Update' : 'Add Link'}
            </button>
          </div>
        </div>
      </form>
    </Popover>
  )
}

function ImagePopover({ editor, isOpen, onClose }) {
  const [url, setUrl] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) { setUrl(''); setTimeout(() => inputRef.current?.focus(), 50) }
  }, [isOpen])

  if (!editor) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (url.trim()) editor.chain().focus().setImage({ src: url.trim() }).run()
    onClose()
  }

  return (
    <Popover isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">Add Image</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="flex h-5 w-5 items-center justify-center rounded text-text-tertiary hover:bg-slate-100">
            <X className="h-3 w-3" />
          </button>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com/image.jpg"
          className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm text-text-primary placeholder-text-tertiary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); handleSubmit(e) } }}
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="rounded px-2.5 py-1 text-xs font-medium text-text-secondary hover:bg-slate-100">Cancel</button>
          <button type="submit" disabled={!url.trim()} className="rounded bg-brand px-2.5 py-1 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50">Add Image</button>
        </div>
      </form>
    </Popover>
  )
}

function VideoPopover({ editor, isOpen, onClose }) {
  const [url, setUrl] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) { setUrl(''); setTimeout(() => inputRef.current?.focus(), 50) }
  }, [isOpen])

  if (!editor) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (url.trim()) editor.chain().focus().setYoutubeVideo({ src: url.trim() }).run()
    onClose()
  }

  return (
    <Popover isOpen={isOpen} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">Add YouTube Video</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="flex h-5 w-5 items-center justify-center rounded text-text-tertiary hover:bg-slate-100">
            <X className="h-3 w-3" />
          </button>
        </div>
        <input
          ref={inputRef}
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://youtube.com/watch?v=..."
          className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm text-text-primary placeholder-text-tertiary focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); handleSubmit(e) } }}
        />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="rounded px-2.5 py-1 text-xs font-medium text-text-secondary hover:bg-slate-100">Cancel</button>
          <button type="submit" disabled={!url.trim()} className="rounded bg-brand px-2.5 py-1 text-xs font-medium text-white hover:bg-brand-hover disabled:opacity-50">Add Video</button>
        </div>
      </form>
    </Popover>
  )
}

function TablePopover({ editor, isOpen, onClose }) {
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(3)

  if (!editor) return null

  const handleInsert = (e) => {
    e.preventDefault()
    e.stopPropagation()
    editor.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run()
    onClose()
  }

  return (
    <Popover isOpen={isOpen} onClose={onClose} width="w-64">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">Insert Table</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="flex h-5 w-5 items-center justify-center rounded text-text-tertiary hover:bg-slate-100">
            <X className="h-3 w-3" />
          </button>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <label className="mb-1 block text-xs text-text-tertiary">Rows</label>
            <input type="number" min={1} max={10} value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-full rounded-md border border-border bg-surface px-2 py-1 text-sm text-text-primary focus:border-brand focus:outline-none" />
          </div>
          <div className="flex-1">
            <label className="mb-1 block text-xs text-text-tertiary">Columns</label>
            <input type="number" min={1} max={10} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="w-full rounded-md border border-border bg-surface px-2 py-1 text-sm text-text-primary focus:border-brand focus:outline-none" />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="rounded px-2.5 py-1 text-xs font-medium text-text-secondary hover:bg-slate-100">Cancel</button>
          <button type="button" onClick={handleInsert} className="rounded bg-brand px-2.5 py-1 text-xs font-medium text-white hover:bg-brand-hover">Insert</button>
        </div>
      </div>
    </Popover>
  )
}

function ColorPicker({ editor, isOpen, onClose, type }) {
  const palette = type === 'highlight' ? highlightColors : colors

  if (!editor) return null

  const handleSelect = (e, color) => {
    e.preventDefault()
    e.stopPropagation()
    if (type === 'highlight') {
      if (color) editor.chain().focus().toggleHighlight({ color }).run()
      else editor.chain().focus().unsetHighlight().run()
    } else {
      if (color) editor.chain().focus().setColor(color).run()
      else editor.chain().focus().unsetColor().run()
    }
    onClose()
  }

  return (
    <Popover isOpen={isOpen} onClose={onClose} width="w-48">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">{type === 'highlight' ? 'Highlight' : 'Text Color'}</span>
          <button type="button" onClick={(e) => { e.stopPropagation(); onClose() }} className="flex h-5 w-5 items-center justify-center rounded text-text-tertiary hover:bg-slate-100">
            <X className="h-3 w-3" />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {palette.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={(e) => handleSelect(e, c.value)}
              className="flex h-7 w-full items-center justify-center rounded border border-border text-[10px] text-text-secondary hover:bg-slate-50"
              title={c.name}
            >
              {c.value ? (
                <span className="h-4 w-4 rounded-sm" style={{ backgroundColor: c.value }} />
              ) : (
                <span className="text-[10px]">None</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </Popover>
  )
}

export default function EditorToolbar({ editor }) {
  const [linkOpen, setLinkOpen] = useState(false)
  const [imageOpen, setImageOpen] = useState(false)
  const [videoOpen, setVideoOpen] = useState(false)
  const [tableOpen, setTableOpen] = useState(false)
  const [colorOpen, setColorOpen] = useState(false)
  const [highlightOpen, setHighlightOpen] = useState(false)

  const linkRef = useRef(null)
  const imageRef = useRef(null)
  const videoRef = useRef(null)
  const tableRef = useRef(null)
  const colorRef = useRef(null)
  const highlightRef = useRef(null)

  if (!editor) {
    return (
      <div className="flex flex-wrap items-center gap-0.5 border-b border-border bg-slate-50 px-3 py-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-8 w-8 animate-pulse rounded bg-slate-200" />
        ))}
      </div>
    )
  }

  const ToolButton = ({ onClick, isActive, title, children, refProp }) => (
    <div className="relative" ref={refProp}>
      <button
        type="button"
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick() }}
        className={`${toolbarButton} ${isActive ? toolbarButtonActive : ''}`}
        title={title}
      >
        {children}
      </button>
    </div>
  )

  const Divider = () => <div className="mx-1 h-5 w-px bg-border" />

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b border-border bg-slate-50 px-3 py-2">
      {/* Text Style */}
      <ToolButton onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="Bold">
        <Bold className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="Italic">
        <Italic className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="Underline">
        <Underline className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')} title="Strikethrough">
        <Strikethrough className="h-4 w-4" />
      </ToolButton>

      <Divider />

      {/* Headings */}
      <ToolButton onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} isActive={editor.isActive('heading', { level: 1 })} title="Heading 1">
        <Heading1 className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} isActive={editor.isActive('heading', { level: 2 })} title="Heading 2">
        <Heading2 className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} isActive={editor.isActive('heading', { level: 3 })} title="Heading 3">
        <Heading3 className="h-4 w-4" />
      </ToolButton>

      <Divider />

      {/* Alignment */}
      <ToolButton onClick={() => editor.chain().focus().setTextAlign('left').run()} isActive={editor.isActive({ textAlign: 'left' })} title="Align Left">
        <AlignLeft className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().setTextAlign('center').run()} isActive={editor.isActive({ textAlign: 'center' })} title="Align Center">
        <AlignCenter className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().setTextAlign('right').run()} isActive={editor.isActive({ textAlign: 'right' })} title="Align Right">
        <AlignRight className="h-4 w-4" />
      </ToolButton>

      <Divider />

      {/* Lists */}
      <ToolButton onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="Bullet List">
        <List className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="Ordered List">
        <ListOrdered className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')} title="Quote">
        <Quote className="h-4 w-4" />
      </ToolButton>

      <Divider />

      {/* Colors */}
      <div className="relative" ref={colorRef}>
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setColorOpen((o) => !o) }}
          className={`${toolbarButton} ${editor.isActive('textStyle') ? toolbarButtonActive : ''}`}
          title="Text Color"
        >
          <Palette className="h-4 w-4" />
        </button>
        <ColorPicker editor={editor} isOpen={colorOpen} onClose={() => setColorOpen(false)} type="color" />
      </div>
      <div className="relative" ref={highlightRef}>
        <button
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setHighlightOpen((o) => !o) }}
          className={`${toolbarButton} ${editor.isActive('highlight') ? toolbarButtonActive : ''}`}
          title="Highlight"
        >
          <Highlighter className="h-4 w-4" />
        </button>
        <ColorPicker editor={editor} isOpen={highlightOpen} onClose={() => setHighlightOpen(false)} type="highlight" />
      </div>

      <Divider />

      {/* Link & Media */}
      <div className="relative" ref={linkRef}>
        <ToolButton onClick={() => setLinkOpen((o) => !o)} isActive={editor.isActive('link')} title="Link" refProp={linkRef}>
          <Link className="h-4 w-4" />
        </ToolButton>
        <LinkPopover editor={editor} isOpen={linkOpen} onClose={() => setLinkOpen(false)} />
      </div>
      <div className="relative" ref={imageRef}>
        <ToolButton onClick={() => setImageOpen((o) => !o)} title="Image" refProp={imageRef}>
          <Image className="h-4 w-4" />
        </ToolButton>
        <ImagePopover editor={editor} isOpen={imageOpen} onClose={() => setImageOpen(false)} />
      </div>
      <div className="relative" ref={videoRef}>
        <ToolButton onClick={() => setVideoOpen((o) => !o)} title="YouTube Video" refProp={videoRef}>
          <Video className="h-4 w-4" />
        </ToolButton>
        <VideoPopover editor={editor} isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
      </div>
      <div className="relative" ref={tableRef}>
        <ToolButton onClick={() => setTableOpen((o) => !o)} title="Table" refProp={tableRef}>
          <Table className="h-4 w-4" />
        </ToolButton>
        <TablePopover editor={editor} isOpen={tableOpen} onClose={() => setTableOpen(false)} />
      </div>

      <Divider />

      {/* History */}
      <ToolButton onClick={() => editor.chain().focus().undo().run()} title="Undo">
        <Undo className="h-4 w-4" />
      </ToolButton>
      <ToolButton onClick={() => editor.chain().focus().redo().run()} title="Redo">
        <Redo className="h-4 w-4" />
      </ToolButton>
    </div>
  )
}
