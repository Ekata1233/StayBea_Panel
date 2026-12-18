"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import {
  useEditor,
  EditorContent,
  useEditorState,
} from "@tiptap/react";

import StarterKit from "@tiptap/starter-kit";

import Placeholder from "@tiptap/extension-placeholder";

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Heading1,
  Heading2,
  Heading3,
  Pilcrow,
  List,
  ListOrdered,
  Quote,
  Undo2,
  Redo2,
  Braces,
  RemoveFormatting,
  Minus,
} from "lucide-react";

import type {
  AgreementEditorProps,
} from "@/types/eventsGlobal.types";

// ==========================================
// TOOLBAR BUTTON
// ==========================================

interface ToolbarButtonProps {
  children: ReactNode;

  title: string;

  active?: boolean;

  disabled?: boolean;

  onClick: () => void;
}

function ToolbarButton({
  children,
  title,
  active = false,
  disabled = false,
  onClick,
}: ToolbarButtonProps) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      disabled={disabled}
      onClick={onClick}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? "bg-primary/10 text-primary"
          : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/10"
      }`}
    >
      {children}
    </button>
  );
}

// ==========================================
// TOOLBAR DIVIDER
// ==========================================

function ToolbarDivider() {
  return (
    <div className="mx-1 h-6 w-px bg-gray-200 dark:bg-white/10" />
  );
}

// ==========================================
// AGREEMENT EDITOR
// ==========================================

export default function AgreementEditor({
  content,
  onChange,
  disabled = false,
}: AgreementEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,

    extensions: [
      StarterKit,

      Placeholder.configure({
        placeholder:
          "Write your partner agreement here...",
      }),
    ],

    content,

    editable: !disabled,

    editorProps: {
      attributes: {
        class:
          "agreement-editor min-h-[380px] px-5 py-5 outline-none text-sm leading-7 text-gray-700 dark:text-gray-200",
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  // ========================================
  // TOOLBAR STATE
  // ========================================

  const toolbarState = useEditorState({
    editor,

    selector: ({ editor }) => {
      if (!editor) {
        return null;
      }

      return {
        paragraph:
          editor.isActive("paragraph"),

        heading1:
          editor.isActive("heading", {
            level: 1,
          }),

        heading2:
          editor.isActive("heading", {
            level: 2,
          }),

        heading3:
          editor.isActive("heading", {
            level: 3,
          }),

        bold: editor.isActive("bold"),

        italic: editor.isActive("italic"),

        underline:
          editor.isActive("underline"),

        strike: editor.isActive("strike"),

        bulletList:
          editor.isActive("bulletList"),

        orderedList:
          editor.isActive("orderedList"),

        blockquote:
          editor.isActive("blockquote"),

        canUndo: editor.can().undo(),

        canRedo: editor.can().redo(),
      };
    },
  });

  // ========================================
  // SYNC API CONTENT
  // ========================================

  useEffect(() => {
    if (!editor) return;

    if (editor.getHTML() !== content) {
      editor.commands.setContent(
        content || "",
        {
          emitUpdate: false,
        },
      );
    }
  }, [editor, content]);

  // ========================================
  // EDITABLE STATE
  // ========================================

  useEffect(() => {
    editor?.setEditable(!disabled);
  }, [editor, disabled]);

  if (!editor) {
    return (
      <div className="flex min-h-[380px] items-center justify-center rounded-lg border border-stroke text-sm text-gray-500 dark:border-strokedark">
        Loading agreement editor...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-stroke dark:border-strokedark">

      {/* Editor Toolbar */}

      <div className="flex flex-wrap items-center gap-1 border-b border-stroke bg-gray-50 px-3 py-2 dark:border-strokedark dark:bg-white/5">

        <ToolbarButton
          title="Paragraph"
          active={toolbarState?.paragraph}
          disabled={disabled}
          onClick={() =>
            editor.chain().focus().setParagraph().run()
          }
        >
          <Pilcrow size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Heading 1"
          active={toolbarState?.heading1}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({ level: 1 })
              .run()
          }
        >
          <Heading1 size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Heading 2"
          active={toolbarState?.heading2}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({ level: 2 })
              .run()
          }
        >
          <Heading2 size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Heading 3"
          active={toolbarState?.heading3}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleHeading({ level: 3 })
              .run()
          }
        >
          <Heading3 size={17} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="Bold"
          active={toolbarState?.bold}
          disabled={disabled}
          onClick={() =>
            editor.chain().focus().toggleBold().run()
          }
        >
          <Bold size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Italic"
          active={toolbarState?.italic}
          disabled={disabled}
          onClick={() =>
            editor.chain().focus().toggleItalic().run()
          }
        >
          <Italic size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Underline"
          active={toolbarState?.underline}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleUnderline()
              .run()
          }
        >
          <Underline size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Strikethrough"
          active={toolbarState?.strike}
          disabled={disabled}
          onClick={() =>
            editor.chain().focus().toggleStrike().run()
          }
        >
          <Strikethrough size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="Bullet list"
          active={toolbarState?.bulletList}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBulletList()
              .run()
          }
        >
          <List size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Numbered list"
          active={toolbarState?.orderedList}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleOrderedList()
              .run()
          }
        >
          <ListOrdered size={17} />
        </ToolbarButton>

        <ToolbarButton
          title="Blockquote"
          active={toolbarState?.blockquote}
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .toggleBlockquote()
              .run()
          }
        >
          <Quote size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Horizontal line"
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .setHorizontalRule()
              .run()
          }
        >
          <Minus size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        <ToolbarButton
          title="Clear formatting"
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .unsetAllMarks()
              .clearNodes()
              .run()
          }
        >
          <RemoveFormatting size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Undo"
          disabled={
            disabled || !toolbarState?.canUndo
          }
          onClick={() =>
            editor.chain().focus().undo().run()
          }
        >
          <Undo2 size={16} />
        </ToolbarButton>

        <ToolbarButton
          title="Redo"
          disabled={
            disabled || !toolbarState?.canRedo
          }
          onClick={() =>
            editor.chain().focus().redo().run()
          }
        >
          <Redo2 size={16} />
        </ToolbarButton>

        <ToolbarDivider />

        {/* Dynamic Partner Name */}

        <button
          type="button"
          disabled={disabled}
          onClick={() =>
            editor
              .chain()
              .focus()
              .insertContent({
                type: "text",
                text: "{{partnerLegalName}}",
              })
              .run()
          }
          className="ml-auto flex items-center gap-1.5 rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1.5 text-xs font-medium text-primary transition hover:bg-primary/10 disabled:opacity-50"
        >
          <Braces size={14} />

          Partner Name
        </button>
      </div>

      {/* Editor Content */}

      <EditorContent editor={editor} />

      {/* Editor Footer */}

      <div className="flex items-center justify-between border-t border-stroke bg-gray-50 px-4 py-2 text-xs text-gray-500 dark:border-strokedark dark:bg-white/5">
        <span>Rich text editor</span>

        <span>HTML format</span>
      </div>

      {/* Editor Styles */}

      <style jsx global>{`
        .agreement-editor h1 {
          font-size: 26px;
          line-height: 1.4;
          font-weight: 700;
          margin: 0 0 16px;
        }

        .agreement-editor h2 {
          font-size: 19px;
          line-height: 1.5;
          font-weight: 650;
          margin: 22px 0 8px;
        }

        .agreement-editor h3 {
          font-size: 16px;
          font-weight: 600;
          margin: 16px 0 8px;
        }

        .agreement-editor p {
          margin-bottom: 12px;
        }

        .agreement-editor strong {
          font-weight: 700;
        }

        .agreement-editor ul {
          list-style-type: disc;
          padding-left: 24px;
          margin-bottom: 12px;
        }

        .agreement-editor ol {
          list-style-type: decimal;
          padding-left: 24px;
          margin-bottom: 12px;
        }

        .agreement-editor blockquote {
          border-left: 3px solid #9ca3af;
          padding-left: 16px;
          margin: 16px 0;
          font-style: italic;
        }

        .agreement-editor hr {
          border: 0;
          border-top: 1px solid #d1d5db;
          margin: 20px 0;
        }

        .agreement-editor
          p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          color: #9ca3af;
          float: left;
          height: 0;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}