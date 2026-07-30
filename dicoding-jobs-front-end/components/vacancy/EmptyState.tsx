import Link from "next/link";
import { BriefcaseBusiness, SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";

type Props = {
  variant: "empty" | "search";
  query?: string;
  onClearSearch?: () => void;
  createHref?: string;
};

export function EmptyState({
  variant,
  query,
  onClearSearch,
  createHref,
}: Props) {
  const isSearch = variant === "search";

  return (
    <div className="flex flex-col items-center px-4 py-16 text-center sm:py-20">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F4F6] text-[#6B7280]">
        {isSearch ? (
          <SearchX size={28} strokeWidth={1.5} aria-hidden />
        ) : (
          <BriefcaseBusiness size={28} strokeWidth={1.5} aria-hidden />
        )}
      </div>

      <h3 className="text-lg font-bold text-foreground">
        {isSearch ? "Tidak ada hasil pencarian" : "Belum ada lowongan"}
      </h3>

      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
        {isSearch ? (
          <>
            Tidak menemukan lowongan untuk{" "}
            <span className="font-medium text-foreground">
              &ldquo;{query}&rdquo;
            </span>
            . Coba kata kunci lain atau hapus filter pencarian.
          </>
        ) : createHref ? (
          <>Belum ada lowongan yang ditampilkan. Buat lowongan pertama Anda.</>
        ) : (
          <>
            Saat ini belum ada lowongan aktif. Cek lagi nanti, atau cari dengan
            kata kunci lain.
          </>
        )}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {isSearch && onClearSearch && (
          <Button type="button" variant="outline" onClick={onClearSearch}>
            Hapus pencarian
          </Button>
        )}
        {createHref && (
          <Link href={createHref}>
            <Button type="button">Buat lowongan</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
