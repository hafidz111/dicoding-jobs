"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { VacancyHero, HeroPill } from "@/components/vacancy/VacancyHero";
import { JobSearch } from "@/components/vacancy/JobSearch";
import { JobCard } from "@/components/vacancy/JobCard";
import { EmptyState } from "@/components/vacancy/EmptyState";
import { JobCardSkeletonList } from "@/components/ui/Skeleton";
import { NumberedPagination } from "@/components/ui/numbered-pagination";
import { useToastOnError } from "@/hooks/useToastOnError";
import { useVacancies } from "@/hooks/useVacancies";
import {
  parsePageParam,
  totalPagesFromCount,
} from "@/lib/utils/pagination";

export function VacanciesList() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const page = parsePageParam(searchParams.get("page"));

  const { data, isPending, isError, error, isFetching } = useVacancies(
    query,
    page,
  );
  const jobs = data?.jobs ?? [];
  const totalPages = totalPagesFromCount(data?.count ?? 0);
  const hasQuery = query.trim().length > 0;

  useToastOnError(isError, error, "Gagal memuat daftar lowongan");

  const syncParams = (next: { q?: string; page?: number }, replace = false) => {
    const params = new URLSearchParams(searchParams.toString());
    const nextQuery = next.q !== undefined ? next.q : query;
    const nextPage = next.page !== undefined ? next.page : page;

    if (nextQuery.trim()) params.set("q", nextQuery.trim());
    else params.delete("q");

    if (nextPage > 1) params.set("page", String(nextPage));
    else params.delete("page");

    const qs = params.toString();
    const href = qs ? `${pathname}?${qs}` : pathname;
    if (replace) router.replace(href, { scroll: false });
    else router.push(href, { scroll: false });
  };

  const updateQuery = (next: string) => {
    syncParams({ q: next, page: 1 }, true);
  };

  return (
    <>
      <VacancyHero
        title={
          <>
            <span className="block">Temukan lowongan yang</span>
            <span className="inline-flex flex-wrap items-center gap-x-2">
              cocok untuk kamu
              <HeroPill />
            </span>
          </>
        }
      />

      <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-xl font-bold text-foreground">
            {hasQuery && !isError
              ? "Hasil Pencarian"
              : "Daftar Pekerjaan Terbaru"}
          </h2>
          <JobSearch value={query} onChange={updateQuery} />
        </div>

        {isPending ? (
          <JobCardSkeletonList />
        ) : isError || jobs.length === 0 ? (
          <EmptyState
            variant={hasQuery && !isError ? "search" : "empty"}
            query={query.trim()}
            onClearSearch={
              hasQuery && !isError ? () => updateQuery("") : undefined
            }
          />
        ) : (
          <>
            <div
              className={`flex flex-col gap-3 ${isFetching ? "opacity-70" : ""}`}
            >
              {jobs.map((vacancy) => (
                <JobCard key={vacancy.id} vacancy={vacancy} />
              ))}
            </div>
            <NumberedPagination
              page={page}
              totalPages={totalPages}
              onChange={(nextPage) => syncParams({ page: nextPage })}
            />
          </>
        )}
      </section>
    </>
  );
}
