export const vacancyKeys = {
  all: ["vacancies"] as const,
  list: (q?: string, page = 1) => ["vacancies", "list", q ?? "", page] as const,
  detail: (id: string) => ["vacancies", "detail", id] as const,
};
