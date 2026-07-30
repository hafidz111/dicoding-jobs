import { Search } from "lucide-react";
import { Input } from "@/components/ui/Input";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function JobSearch({
  value,
  onChange,
  placeholder = "Pekerjaan apa yang sedang kamu cari?",
}: Props) {
  return (
    <div className="relative w-full max-w-md">
      <Search
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
        size={16}
      />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="rounded-full pl-9"
        aria-label="Cari lowongan"
      />
    </div>
  );
}
