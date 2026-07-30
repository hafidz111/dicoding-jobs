import type { ExperienceLevel, JobType, Vacancy } from "@/types/vacancy";
import { indonesianApiMessage } from "@/lib/api/errors";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api";

export const PAGE_SIZE = 10;

export type CreateVacancyInput = {
  title: string;
  jobType: JobType;
  candidatesNeeded: number;
  applyBefore: string;
  location: string;
  isRemote: boolean;
  description: string;
  experienceLevel: ExperienceLevel;
  salaryMin?: number;
  salaryMax?: number;
  showSalary: boolean;
  position?: string;
};

export type VacancyListResponse = {
  message?: string;
  count: number;
  next: string | null;
  previous: string | null;
  jobs: Vacancy[];
};

type MessageDataResponse<T> = {
  message: string;
  data: T;
};

type MessageOnlyResponse = {
  message: string;
};

class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
    });
  } catch {
    throw new ApiError(indonesianApiMessage(0), 0);
  }

  if (response.status === 204) {
    const body = await response.json().catch(() => null);
    return (body ?? undefined) as T;
  }

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const bodyMessage =
      body && typeof body === "object" && "message" in body
        ? String(body.message)
        : null;
    throw new ApiError(
      indonesianApiMessage(response.status, bodyMessage),
      response.status,
    );
  }

  return body as T;
}

export async function getVacancies(
  query?: string,
  page = 1,
): Promise<VacancyListResponse> {
  const params = new URLSearchParams();
  if (query?.trim()) params.set("q", query.trim());
  params.set("page", String(page));
  params.set("page_size", String(PAGE_SIZE));

  return request<VacancyListResponse>(`/vacancies/?${params.toString()}`);
}

export async function getVacancyById(id: string): Promise<Vacancy> {
  const res = await request<MessageDataResponse<Vacancy>>(`/vacancies/${id}/`);
  return res.data;
}

export async function createVacancy(
  input: CreateVacancyInput,
): Promise<MessageDataResponse<Vacancy>> {
  return request<MessageDataResponse<Vacancy>>("/vacancies/", {
    method: "POST",
    body: JSON.stringify({
      ...input,
      position: input.position || input.title,
    }),
  });
}

export async function updateVacancy(
  id: string,
  input: CreateVacancyInput,
): Promise<MessageDataResponse<Vacancy>> {
  return request<MessageDataResponse<Vacancy>>(`/vacancies/${id}/`, {
    method: "PUT",
    body: JSON.stringify({
      ...input,
      position: input.position || input.title,
    }),
  });
}

export async function deleteVacancy(id: string): Promise<MessageOnlyResponse> {
  return request<MessageOnlyResponse>(`/vacancies/${id}/`, {
    method: "DELETE",
  });
}
