import { forwardRef, type ButtonHTMLAttributes } from "react";

type Variant = "primary" | "outline" | "danger";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
};

const styles: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-[#152238]",
  outline: "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50",
  danger:
    "border border-red-100 bg-[#FDECEC] text-[#E05A5A] hover:bg-[#FBDADA]",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", className = "", ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  );
});
