"use client";

import { RouteError } from "@/components/ui/RouteError";

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <RouteError
      title="Gagal memuat dashboard"
      message="Daftar lowongan Anda tidak dapat ditampilkan. Coba muat ulang."
      reset={reset}
    />
  );
}
