export function formatSalary(min?: number | null, max?: number | null) {
  const fmt = (n: number) => `Rp${new Intl.NumberFormat("id-ID").format(n)}`;

  if (min != null && max != null) {
    return `${fmt(min)} - ${fmt(max)} per bulan`;
  }
  if (min != null) return fmt(min);
  if (max != null) return fmt(max);
  return null;
}

export function formatSalaryInput(value: string) {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  return new Intl.NumberFormat("id-ID").format(Number(digits));
}

export function parseSalaryInput(value?: string) {
  if (!value?.trim()) return undefined;
  const n = Number(value.replace(/\D/g, ""));
  return Number.isFinite(n) ? n : undefined;
}
