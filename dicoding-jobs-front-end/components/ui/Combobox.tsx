"use client";

import { useDeferredValue, useEffect, useId, useRef, useState } from "react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  options: readonly string[];
  placeholder?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  "aria-label"?: string;
  maxSuggestions?: number;
};

export function Combobox({
  value,
  onChange,
  onBlur,
  options,
  placeholder,
  name,
  required,
  disabled = false,
  id,
  "aria-label": ariaLabel,
  maxSuggestions = 12,
}: Props) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const deferred = useDeferredValue(value.trim().toLowerCase());

  const suggestions = (() => {
    if (!deferred) return options.slice(0, maxSuggestions);
    return options
      .filter((opt) => opt.toLowerCase().includes(deferred))
      .slice(0, maxSuggestions);
  })();

  useEffect(() => {
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <input
        id={id}
        name={name}
        value={value}
        required={required}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-autocomplete="list"
        aria-expanded={open && !disabled}
        aria-controls={listId}
        role="combobox"
        autoComplete="off"
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-gray-400 focus:border-accent-blue disabled:cursor-not-allowed disabled:bg-[#F3F4F6] disabled:text-muted"
        onFocus={() => {
          if (!disabled) setOpen(true);
        }}
        onChange={(e) => {
          if (disabled) return;
          onChange(e.target.value);
          setOpen(true);
        }}
        onBlur={onBlur}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      />

      {!disabled && open && suggestions.length > 0 && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-[#E5E5E5] bg-white py-1 shadow-md"
        >
          {suggestions.map((opt) => (
            <li key={opt} role="option" aria-selected={opt === value}>
              <button
                type="button"
                className={`block w-full px-3 py-2 text-left text-sm transition hover:bg-[#F3F4F6] ${
                  opt === value ? "bg-[#F3F4F6] font-medium" : "text-foreground"
                }`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}

      {!disabled && open && value.trim() && suggestions.length === 0 && (
        <div className="absolute z-20 mt-1 w-full rounded-lg border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-muted shadow-md">
          Tidak ada saran. Nilai yang diketik tetap bisa dipakai.
        </div>
      )}
    </div>
  );
}
