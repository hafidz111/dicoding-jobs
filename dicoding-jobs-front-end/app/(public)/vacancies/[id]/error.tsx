"use client";

import { RouteError } from "@/components/ui/RouteError";

export default function VacancyDetailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteError
      title="Gagal memuat detail"
      message="Detail lowongan tidak dapat ditampilkan. Coba muat ulang halaman."
      reset={reset}
    />
  );
}
