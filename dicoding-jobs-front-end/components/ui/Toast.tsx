"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CircleCheck, CircleAlert } from "lucide-react";

type ToastKind = "success" | "error";

type ToastItem = {
  id: number;
  kind: ToastKind;
  message: string;
};

type ToastApi = {
  success: (message: string) => void;
  error: (message: string) => void;
};

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const push = useCallback((kind: ToastKind, message: string) => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, kind, message }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 3500);
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      success: (message) => push("success", message),
      error: (message) => push("error", message),
    }),
    [push],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        className="pointer-events-none fixed top-4 left-1/2 z-50 flex max-w-[min(100%-2rem,24rem)] -translate-x-1/2 flex-col items-center gap-2"
        aria-live="polite"
      >
        {items.map((item) => {
          const Icon = item.kind === "success" ? CircleCheck : CircleAlert;
          return (
            <div
              key={item.id}
              className={`pointer-events-auto inline-flex w-fit max-w-full items-center gap-2 rounded-md border px-3 py-2 text-sm shadow-sm ${
                item.kind === "success"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              <Icon
                size={18}
                strokeWidth={2}
                className="shrink-0"
                aria-hidden
              />
              <span className="leading-snug">{item.message}</span>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast harus di dalam ToastProvider");
  return ctx;
}
