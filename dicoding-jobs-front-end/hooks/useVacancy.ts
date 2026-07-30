"use client";
import { getVacancyById } from "@/lib/api/vacancies";
import { vacancyKeys } from "@/lib/query/keys";
import { useQuery } from "@tanstack/react-query";

export function useVacancy(id: string) {
  return useQuery({
    queryKey: vacancyKeys.detail(id),
    queryFn: () => getVacancyById(id),
    enabled: !!id,
  });
}
