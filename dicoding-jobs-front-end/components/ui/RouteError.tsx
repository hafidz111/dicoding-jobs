"use client";

import { Button } from "@/components/ui/Button";

type Props = {
  title?: string;
  message?: string;
  reset: () => void;
};

export function RouteError({
  title = "Terjadi kesalahan",
  message = "Halaman gagal dimuat. Coba muat ulang.",
  reset,
}: Props) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        {message}
      </p>
      <Button type="button" className="mt-8" onClick={reset}>
        Coba lagi
      </Button>
    </main>
  );
}
