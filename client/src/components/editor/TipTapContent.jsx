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
import Image from '@tiptap/extension-image'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import Highlight from '@tiptap/extension-highlight'
import { Color } from '@tiptap/extension-text-style'
import { TextStyle } from '@tiptap/extension-text-style'
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table'
import Youtube from '@tiptap/extension-youtube'

export default function TipTapContent({ content }) {
  const editor = useEditor({
    extensions: [
      Document, Paragraph, Text,
      Heading.configure({ levels: [1, 2, 3] }),
      Bold, Italic, Strike, Code,
      Blockquote, BulletList, OrderedList, ListItem,
      HardBreak, HorizontalRule,
      Image.configure({ inline: false, allowBase64: false }),
      Link.configure({ openOnClick: true }),
      Underline,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Highlight.configure({ multicolor: true }),
      Color, TextStyle,
      Table.configure({ resizable: true }),
      TableRow, TableHeader, TableCell,
      Youtube.configure({ inline: false }),
    ],
    content: content || { type: 'doc', content: [{ type: 'paragraph' }] },
    immediatelyRender: false,
    editable: false,
    editorProps: {
      attributes: {
        class: 'prose prose-sm max-w-none pointer-events-none select-text',
      },
    },
  })

  return <EditorContent editor={editor} />
}
