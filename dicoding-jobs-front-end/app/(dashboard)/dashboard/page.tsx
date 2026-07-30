"use client";

import Link from "next/link";
import { Suspense, useCallback, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { NumberedPagination } from "@/components/ui/numbered-pagination";
import { DashboardCardSkeletonList } from "@/components/ui/Skeleton";
import { useToast } from "@/components/ui/Toast";
import { DashboardJobCard } from "@/components/vacancy/DashboardJobCard";
import { EmptyState } from "@/components/vacancy/EmptyState";
import { useToastOnError } from "@/hooks/useToastOnError";
import { useVacancies } from "@/hooks/useVacancies";
import { deleteVacancy } from "@/lib/api/vacancies";
import { getErrorMessage } from "@/lib/api/errors";
import { vacancyKeys } from "@/lib/query/keys";
import { parsePageParam, totalPagesFromCount } from "@/lib/utils/pagination";
import type { Vacancy } from "@/types/vacancy";

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardCardSkeletonList />}>
      <DashboardPageContent />
    </Suspense>
  );
}

function DashboardPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const page = parsePageParam(searchParams.get("page"));
  const { data, isPending, isError, error, isFetching } = useVacancies(
    undefined,
    page,
  );
  const toast = useToast();
  const queryClient = useQueryClient();
  const [pendingDelete, setPendingDelete] = useState<Vacancy | null>(null);
  const jobs = data?.jobs ?? [];
  const totalPages = totalPagesFromCount(data?.count ?? 0);

  useToastOnError(isError, error, "Gagal memuat daftar lowongan");

  const setPage = (nextPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextPage > 1) params.set("page", String(nextPage));
    else params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const remove = useMutation({
    mutationFn: (id: string) => deleteVacancy(id),
    onSuccess: (res) => {
      toast.success(res?.message || "Lowongan berhasil dihapus");
      setPendingDelete(null);
      queryClient.invalidateQueries({ queryKey: vacancyKeys.all });
    },
    onError: (err: Error) => {
      toast.error(getErrorMessage(err, "Gagal menghapus lowongan"));
    },
  });

  const closeDeleteDialog = useCallback(() => {
    if (!remove.isPending) setPendingDelete(null);
  }, [remove.isPending]);

  return (
    <div className="w-full">
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="min-w-0 text-xl font-bold text-[#1A1A1A] md:text-2xl">
          Lowongan Saya
        </h1>
        <Link href="/dashboard/vacancies/create" className="shrink-0">
          <Button className="h-9 rounded-md bg-[#1B2A4A] px-3 text-sm hover:bg-[#152238] sm:h-10 sm:px-4">
            <Plus size={16} strokeWidth={2.25} />
            <span className="sm:hidden">Buat</span>
            <span className="hidden sm:inline">Buat lowongan</span>
          </Button>
        </Link>
      </div>

      {isPending ? (
        <DashboardCardSkeletonList />
      ) : isError || jobs.length === 0 ? (
        <EmptyState variant="empty" createHref="/dashboard/vacancies/create" />
      ) : (
        <>
          <div
            className={`flex flex-col gap-3 ${isFetching ? "opacity-70" : ""}`}
          >
            {jobs.map((vacancy) => (
              <DashboardJobCard
                key={vacancy.id}
                vacancy={vacancy}
                onRequestDelete={setPendingDelete}
              />
            ))}
          </div>
          <NumberedPagination
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </>
      )}

      <ConfirmDialog
        open={pendingDelete != null}
        tone="danger"
        title="Hapus lowongan?"
        description={
          pendingDelete
            ? `Lowongan “${pendingDelete.title}” akan dihapus dari daftar aktif. Tindakan ini tidak bisa dibatalkan.`
            : ""
        }
        confirmLabel="Ya, hapus"
        cancelLabel="Batal"
        loading={remove.isPending}
        onCancel={closeDeleteDialog}
        onConfirm={() => {
          if (pendingDelete) remove.mutate(pendingDelete.id);
        }}
      />
    </div>
  );
}
