import type { Metadata } from "next";
import { Suspense } from "react";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { VacanciesList } from "@/components/vacancy/VacanciesList";
import { JobCardSkeletonList } from "@/components/ui/Skeleton";
import { getVacancies } from "@/lib/api/vacancies";
import { makeQueryClient } from "@/lib/query/client";
import { vacancyKeys } from "@/lib/query/keys";
import { parsePageParam } from "@/lib/utils/pagination";

export const metadata: Metadata = {
  title: "Lowongan Kerja",
};

type Props = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

export default async function VacanciesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const query = sp.q ?? "";
  const page = parsePageParam(sp.page);

  const queryClient = makeQueryClient();
  await queryClient.prefetchQuery({
    queryKey: vacancyKeys.list(query, page),
    queryFn: () => getVacancies(query, page),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense
        fallback={
          <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
            <JobCardSkeletonList />
          </section>
        }
      >
        <VacanciesList />
      </Suspense>
    </HydrationBoundary>
  );
}
