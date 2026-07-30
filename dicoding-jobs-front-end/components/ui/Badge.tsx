type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Badge({ children, className = "" }: Props) {
  return (
    <span
      className={`inline-flex rounded-full bg-[#E8F1FF] px-3 py-1 text-sm font-medium text-[#2F80ED] ${className}`}
    >
      {children}
    </span>
  );
}
