"use client";
import { getVacancies } from "@/lib/api/vacancies";
import { vacancyKeys } from "@/lib/query/keys";
import { useQuery } from "@tanstack/react-query";

export function useVacancies(query?: string, page = 1) {
  return useQuery({
    queryKey: vacancyKeys.list(query, page),
    queryFn: () => getVacancies(query, page),
  });
}
