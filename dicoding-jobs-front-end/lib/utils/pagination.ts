import { PAGE_SIZE } from "@/lib/api/vacancies";

export function parsePageParam(raw: string | null | undefined): number {
  return Math.max(1, Number(raw || 1) || 1);
}

export function totalPagesFromCount(
  count: number,
  pageSize: number = PAGE_SIZE,
): number {
  return Math.max(1, Math.ceil(count / pageSize));
}
