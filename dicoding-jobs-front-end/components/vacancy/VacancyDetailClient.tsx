"use client";

import { useVacancy } from "@/hooks/useVacancy";
import { useToastOnError } from "@/hooks/useToastOnError";
import { VacancyDetail } from "@/components/vacancy/VacancyDetail";
import { EmptyState } from "@/components/vacancy/EmptyState";
import { VacancyDetailSkeleton } from "@/components/ui/Skeleton";

export function VacancyDetailClient({ id }: { id: string }) {
  const { data, isPending, isError, error } = useVacancy(id);

  useToastOnError(isError, error, "Gagal memuat detail lowongan");

  if (isPending) {
    return <VacancyDetailSkeleton />;
  }

  if (isError || !data) {
    return <EmptyState variant="empty" />;
  }

  return <VacancyDetail vacancy={data} />;
}
