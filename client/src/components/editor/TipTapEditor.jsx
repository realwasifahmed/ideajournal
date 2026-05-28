import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Document from '@tiptap/extension-document'
import Paragraph from '@tiptap/extension-paragraph'
import Text from '@tiptap/extension-text'
import Heading from '@tiptap/extension-heading'
import Bold from '@tiptap/extension-bold'
import Italic from '@tiptap/extension-italic'
import Strike from '@tiptap/extension-strike'
import Code from '@tiptap/extension-code'
import Blockquote from '@tiptap/extension-blockquote'
import BulletList from '@tiptap/extension-bullet-list'
import OrderedList from '@tiptap/extension-ordered-list'
import ListItem from '@tiptap/extension-list-item'
import HardBreak from '@tiptap/extension-hard-break'
import HorizontalRule from '@tiptap/extension-horizontal-rule'
import History from '@tiptap/extension-history'
import Dropcursor from '@tiptap/extension-dropcursor'
import Gapcursor from '@tiptap/extension-gapcursor'
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Placeholder from '@tiptap/extension-placeholder'
import { Color } from '@tiptap/extension-text-style'
import { TextStyle } from '@tiptap/extension-text-style'
import Highlight from '@tiptap/extension-highlight'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table'
import Youtube from '@tiptap/extension-youtube'
import { useEffect } from 'react'
import EditorToolbar from './EditorToolbar'

export default function TipTapEditor({
  content,
  onChange,
  placeholder = 'Write something...',
  error,
}) {
  const editor = useEditor({
    extensions: [
      Document,
      Paragraph,
      Text,
      Heading.configure({ levels: [1, 2, 3] }),
      Bold,
      Italic,
      Strike,
      Code,
      Blockquote,
      BulletList,
      OrderedList,
      ListItem,
      HardBreak,
      HorizontalRule,
      History,
      Dropcursor,
      Gapcursor,
      Image.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: {
          class: 'rounded-lg max-h-80 object-cover my-2',
        },
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        linkOnPaste: true,
        defaultProtocol: 'https',
        HTMLAttributes: {
          rel: 'noopener noreferrer',
          target: '_blank',
          class: 'text-brand underline underline-offset-2 hover:text-brand-hover',
        },
      }),
      Placeholder.configure({ placeholder }),
      Color,
      TextStyle,
      Highlight.configure({ multicolor: true }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Youtube.configure({
        inline: false,
        HTMLAttributes: {
          class: 'rounded-lg w-full aspect-video my-2',
        },
      }),
    ],
    content: content || {
      type: 'doc',
      content: [{ type: 'paragraph' }],
    },
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none focus:outline-none min-h-[200px] px-4 py-3',
      },
    },
    onUpdate: ({ editor }) => {
      const json = editor.getJSON()
      onChange?.(json)
    },
  })

  useEffect(() => {
    if (editor && content) {
      const current = editor.getJSON()
      const currentStr = JSON.stringify(current)
      const newStr = JSON.stringify(content)
      if (currentStr !== newStr) {
        editor.commands.setContent(content, false)
      }
    }
  }, [content, editor])

  const wrapperError = error
    ? 'border-danger ring-2 ring-red-500/20'
    : 'border-border focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20'

  return (
    <div className={`w-full rounded-md border bg-surface transition-all duration-150 ${wrapperError}`}>
      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
      {error && <p className="px-4 pb-2 text-xs text-danger">{error}</p>}
    </div>
  )
}
