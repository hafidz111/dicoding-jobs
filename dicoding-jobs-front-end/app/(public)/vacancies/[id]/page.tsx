import type { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { VacancyDetailClient } from "@/components/vacancy/VacancyDetailClient";
import { getVacancyById } from "@/lib/api/vacancies";
import { makeQueryClient } from "@/lib/query/client";
import { vacancyKeys } from "@/lib/query/keys";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  try {
    const vacancy = await getVacancyById(id);
    return {
      title: `${vacancy.companyName} - ${vacancy.title}`,
    };
  } catch {
    return { title: "Lowongan tidak ditemukan" };
  }
}

export default async function VacancyDetailPage({ params }: Props) {
  const { id } = await params;
  const queryClient = makeQueryClient();

  await queryClient.prefetchQuery({
    queryKey: vacancyKeys.detail(id),
    queryFn: () => getVacancyById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <VacancyDetailClient id={id} />
    </HydrationBoundary>
  );
}
