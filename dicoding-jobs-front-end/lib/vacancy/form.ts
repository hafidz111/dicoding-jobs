import type { ExperienceLevel, JobType, Vacancy } from "@/types/vacancy";
import type { CreateVacancyInput } from "@/lib/api/vacancies";
import { formatSalaryInput, parseSalaryInput } from "@/lib/utils/formatSalary";
import { sanitizeHtml } from "@/lib/utils/sanitizeHtml";

export type VacancyFormValues = {
  title: string;
  position: string;
  jobType: JobType | "";
  candidatesNeeded: string;
  applyBefore: string;
  location: string;
  isRemote: boolean;
  descriptionHtml: string;
  salaryMin?: string;
  salaryMax?: string;
  showSalary: boolean;
  experience: ExperienceLevel | "";
};

export const defaultDescription = `<p><strong>Deskripsi Pekerjaan</strong></p>
<p>Sebagai [Posisi Lowongan], Anda akan berpartisipasi dalam proses pembangunan aplikasi yang sedang dibangun dalam perusahaan [Nama Perusahaan]. Anda juga diharapkan mampu bekerja dalam tim.</p>
<p><strong>Tanggung Jawab</strong></p>
<ul>
  <li>Membuat atau memodifikasi program yang sudah ada.</li>
  <li>Bertanggung jawab dalam mengelola program.</li>
</ul>`;

export const emptyVacancyFormValues: VacancyFormValues = {
  title: "",
  position: "",
  jobType: "",
  candidatesNeeded: "",
  applyBefore: "",
  location: "",
  isRemote: false,
  descriptionHtml: defaultDescription,
  salaryMin: "",
  salaryMax: "",
  showSalary: false,
  experience: "",
};

export function vacancyToFormValues(vacancy: Vacancy): VacancyFormValues {
  return {
    title: vacancy.title,
    position: vacancy.position || vacancy.title,
    jobType: vacancy.jobType,
    candidatesNeeded: String(vacancy.candidatesNeeded),
    applyBefore: vacancy.applyBefore.slice(0, 10),
    location: vacancy.location,
    isRemote: vacancy.isRemote,
    descriptionHtml: vacancy.description,
    salaryMin:
      vacancy.salaryMin != null
        ? formatSalaryInput(String(vacancy.salaryMin))
        : "0",
    salaryMax:
      vacancy.salaryMax != null
        ? formatSalaryInput(String(vacancy.salaryMax))
        : "",
    showSalary: vacancy.showSalary,
    experience: vacancy.experienceLevel,
  };
}

export function formValuesToInput(
  values: VacancyFormValues,
): CreateVacancyInput {
  return {
    title: values.title.trim(),
    position: values.position.trim(),
    jobType: values.jobType as JobType,
    candidatesNeeded: Number(values.candidatesNeeded),
    applyBefore: values.applyBefore,
    location: values.location.trim(),
    isRemote: values.isRemote,
    description: sanitizeHtml(values.descriptionHtml),
    experienceLevel: values.experience as ExperienceLevel,
    salaryMin: parseSalaryInput(values.salaryMin),
    salaryMax: parseSalaryInput(values.salaryMax),
    showSalary: values.showSalary,
  };
}

export function todayDateString() {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const d = String(today.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isApplyBeforeValid(
  value: string,
  mode: "create" | "edit",
): true | string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Tanggal tidak valid";
  if (mode === "edit") return true;
  return value >= todayDateString() || "Tanggal harus hari ini atau setelahnya";
}
