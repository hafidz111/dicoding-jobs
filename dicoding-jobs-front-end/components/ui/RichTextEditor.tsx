"use client";

import { useEffect, useRef, useState } from "react";
import {
  Bold,
  Code2,
  ImageIcon,
  Italic,
  Link as LinkIcon,
  Underline,
} from "lucide-react";
import { sanitizeHtml } from "@/lib/utils/sanitizeHtml";

type Props = {
  value: string;
  onChange: (html: string) => void;
};

function ToolbarButton({
  onClick,
  label,
  children,
}: {
  onClick: () => void;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className="rounded p-1.5 text-gray-600 hover:bg-gray-100 hover:text-foreground"
    >
      {children}
    </button>
  );
}

export function RichTextEditor({ value, onChange }: Props) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showSource, setShowSource] = useState(false);
  const [source, setSource] = useState(value);

  useEffect(() => {
    if (
      !showSource &&
      editorRef.current &&
      editorRef.current.innerHTML !== value
    ) {
      editorRef.current.innerHTML = sanitizeHtml(value);
    }
  }, [value, showSource]);

  const run = (command: string, commandValue?: string) => {
    document.execCommand(command, false, commandValue);
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const handleInput = () => {
    if (editorRef.current) onChange(editorRef.current.innerHTML);
  };

  const insertLink = () => {
    const url = window.prompt("Masukkan URL");
    if (url) run("createLink", url);
  };

  const insertImage = () => {
    const url = window.prompt("Masukkan URL gambar");
    if (url) run("insertImage", url);
  };

  const toggleSource = () => {
    if (showSource) {
      onChange(sanitizeHtml(source));
      setShowSource(false);
    } else {
      setSource(value);
      setShowSource(true);
    }
  };

  return (
    <div className="overflow-hidden rounded-lg border border-gray-300 bg-white">
      <div className="flex items-center gap-0.5 border-b border-gray-200 px-2 py-1.5">
        <ToolbarButton label="Bold" onClick={() => run("bold")}>
          <Bold size={16} />
        </ToolbarButton>
        <ToolbarButton label="Italic" onClick={() => run("italic")}>
          <Italic size={16} />
        </ToolbarButton>
        <ToolbarButton label="Underline" onClick={() => run("underline")}>
          <Underline size={16} />
        </ToolbarButton>
        <span className="mx-1 h-4 w-px bg-gray-300" />
        <ToolbarButton label="Link" onClick={insertLink}>
          <LinkIcon size={16} />
        </ToolbarButton>
        <ToolbarButton label="Image" onClick={insertImage}>
          <ImageIcon size={16} />
        </ToolbarButton>
        <ToolbarButton label="Source" onClick={toggleSource}>
          <Code2 size={16} />
        </ToolbarButton>
      </div>

      {showSource ? (
        <textarea
          value={source}
          onChange={(e) => setSource(e.target.value)}
          className="min-h-55 w-full resize-y bg-white px-3 py-3 font-mono text-sm outline-none"
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          className="prose-vacancy min-h-55 max-h-80 overflow-y-auto px-3 py-3 text-sm outline-none"
        />
      )}
    </div>
  );
}
