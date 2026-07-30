import type { ExperienceLevel, JobType } from "@/types/vacancy";

export const jobTypeLabel: Record<JobType, string> = {
  FULL_TIME: "Full-Time",
  PART_TIME: "Part-Time",
  CONTRACT: "Kontrak",
  INTERN: "Intern",
};

export const experienceLabel: Record<ExperienceLevel, string> = {
  LESS_THAN_ONE: "Kurang dari 1 tahun",
  ONE_TO_THREE: "1-3 tahun",
  FOUR_TO_FIVE: "4-5 tahun",
  SIX_TO_TEN: "6-10 tahun",
  MORE_THAN_TEN: "Lebih dari 10 tahun",
};

export const jobTypeOptions = (
  Object.entries(jobTypeLabel) as [JobType, string][]
).map(([value, label]) => ({ value, label }));

export const experienceOptions = (
  Object.entries(experienceLabel) as [ExperienceLevel, string][]
).map(([value, label]) => ({ value, label }));

export const positionOptions = [
  "Software Engineer",
  "Android Developer",
  "iOS Developer",
  "Product Engineer",
  "Code Reviewer",
  "Frontend Developer",
  "Backend Engineer",
  "Fullstack Developer",
  "QA Engineer",
  "DevOps Engineer",
  "Data Analyst",
  "UI/UX Designer",
] as const;
