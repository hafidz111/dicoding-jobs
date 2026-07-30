"use client";

import { useEffect, useId, useRef } from "react";
import { CheckCircle2, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

type ConfirmTone = "danger" | "primary";

type Props = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: ConfirmTone;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

const toneIcon = {
  danger: Trash2,
  primary: CheckCircle2,
} as const;

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "Ya, lanjutkan",
  cancelLabel = "Batal",
  tone = "primary",
  loading = false,
  onConfirm,
  onCancel,
}: Props) {
  const titleId = useId();
  const descId = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  const Icon = toneIcon[tone];

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onCancel();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center p-4"
      role="presentation"
    >
      <button
        type="button"
        aria-label="Tutup dialog"
        className="absolute inset-0 bg-[#1A1A1A]/45 backdrop-blur-[2px]"
        onClick={() => {
          if (!loading) onCancel();
        }}
      />

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative w-full max-w-md rounded-xl border border-[#E5E5E5] bg-white p-6 shadow-lg"
      >
        <button
          type="button"
          aria-label="Tutup"
          disabled={loading}
          onClick={onCancel}
          className="absolute top-4 right-4 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted transition hover:bg-[#F3F4F6] hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
        >
          <X size={18} strokeWidth={2} aria-hidden />
        </button>

        <div className="flex gap-4 pr-8">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
              tone === "danger"
                ? "bg-[#FDECEC] text-[#E05A5A]"
                : "bg-[#E8F0FE] text-accent-blue"
            }`}
          >
            <Icon size={22} strokeWidth={1.75} aria-hidden />
          </div>

          <div className="min-w-0 pt-0.5">
            <h2 id={titleId} className="text-lg font-bold text-[#1A1A1A]">
              {title}
            </h2>
            <p
              id={descId}
              className="mt-1.5 text-sm leading-relaxed text-muted"
            >
              {description}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Button
            ref={cancelRef}
            type="button"
            variant="outline"
            disabled={loading}
            onClick={onCancel}
            className="h-10 min-w-24"
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={tone === "danger" ? "danger" : "primary"}
            disabled={loading}
            onClick={onConfirm}
            className="h-10 min-w-24"
          >
            {loading ? "Memproses..." : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
