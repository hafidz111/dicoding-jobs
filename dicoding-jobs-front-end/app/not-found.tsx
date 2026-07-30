import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-foreground md:text-3xl">
        Halaman tidak ditemukan
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:text-base">
        Maaf, alamat yang kamu buka tidak tersedia atau sudah dipindahkan.
        Periksa kembali URL-nya, atau lanjut cari lowongan di Dicoding Jobs.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
        <Link href="/vacancies">
          <Button type="button">Lihat lowongan</Button>
        </Link>
        <Link href="/dashboard">
          <Button type="button" variant="outline">
            Ke dashboard
          </Button>
        </Link>
      </div>
    </main>
  );
}
