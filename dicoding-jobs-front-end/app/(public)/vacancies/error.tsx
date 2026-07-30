"use client";

import { RouteError } from "@/components/ui/RouteError";

export default function VacanciesError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteError
      title="Gagal memuat lowongan"
      message="Daftar lowongan tidak dapat ditampilkan. Coba muat ulang halaman."
      reset={reset}
    />
  );
}
