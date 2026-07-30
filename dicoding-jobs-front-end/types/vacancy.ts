export type JobType = "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERN";

export type ExperienceLevel =
  | "LESS_THAN_ONE"
  | "ONE_TO_THREE"
  | "FOUR_TO_FIVE"
  | "SIX_TO_TEN"
  | "MORE_THAN_TEN";

export type Vacancy = {
  id: string;
  title: string;
  position?: string;
  companyName: string;
  companyLogoUrl?: string;
  businessSector: string;
  companySize: string;
  jobType: JobType;
  location: string;
  isRemote: boolean;
  experienceLevel: ExperienceLevel;
  description: string;
  candidatesNeeded: number;
  salaryMin?: number;
  salaryMax?: number;
  showSalary: boolean;
  createdAt: string;
  applyBefore: string;
  isDelete?: boolean;
};
