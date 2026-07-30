import type { InputHTMLAttributes, Ref } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  ref?: Ref<HTMLInputElement>;
};

export function Input({ className = "", ref, ...props }: Props) {
  return (
    <input
      ref={ref}
      className={`w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-foreground outline-none placeholder:text-gray-400 focus:border-accent-blue ${className}`}
      {...props}
    />
  );
}
