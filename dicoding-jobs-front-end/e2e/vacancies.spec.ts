import { test, expect, type Page, type Route } from "@playwright/test";

type Vacancy = {
  id: string;
  title: string;
  position: string;
  companyName: string;
  companyLogoUrl: string | null;
  businessSector: string;
  companySize: string;
  jobType: string;
  location: string;
  isRemote: boolean;
  experienceLevel: string;
  description: string;
  candidatesNeeded: number;
  salaryMin: number | null;
  salaryMax: number | null;
  showSalary: boolean;
  createdAt: string;
  applyBefore: string;
  isDelete: boolean;
};

const VACANCY_ID = "11111111-1111-1111-1111-111111111111";
const NEW_ID = "33333333-3333-3333-3333-333333333333";

function seedJobs(): Vacancy[] {
  return [
    {
      id: VACANCY_ID,
      title: "Product Engineer",
      position: "Product Engineer",
      companyName: "Dicoding Indonesia",
      companyLogoUrl: null,
      businessSector: "Technology",
      companySize: "50-100 Karyawan",
      jobType: "FULL_TIME",
      location: "Bandung",
      isRemote: false,
      experienceLevel: "ONE_TO_THREE",
      description: "<p>Bangun produk Dicoding Jobs</p>",
      candidatesNeeded: 1,
      salaryMin: null,
      salaryMax: null,
      showSalary: false,
      createdAt: "2026-07-01",
      applyBefore: "2026-12-30",
      isDelete: false,
    },
    {
      id: "22222222-2222-2222-2222-222222222222",
      title: "Frontend Developer",
      position: "Frontend Developer",
      companyName: "Dicoding Indonesia",
      companyLogoUrl: null,
      businessSector: "Technology",
      companySize: "50-100 Karyawan",
      jobType: "FULL_TIME",
      location: "Jakarta",
      isRemote: true,
      experienceLevel: "ONE_TO_THREE",
      description: "<p>Frontend Dicoding</p>",
      candidatesNeeded: 1,
      salaryMin: null,
      salaryMax: null,
      showSalary: false,
      createdAt: "2026-07-01",
      applyBefore: "2026-12-30",
      isDelete: false,
    },
  ];
}

function json(route: Route, status: number, body: unknown) {
  return route.fulfill({
    status,
    contentType: "application/json",
    body: JSON.stringify(body),
  });
}

async function mockVacanciesApi(page: Page, jobs: Vacancy[]) {
  await page.route("**/api/vacancies/**", async (route) => {
    const request = route.request();
    const method = request.method();
    const url = new URL(request.url());
    const path = url.pathname.replace(/\/$/, "");
    const detailMatch = path.match(/\/vacancies\/([^/]+)$/);
    const id = detailMatch?.[1];

    if (!id) {
      if (method === "GET") {
        const q = (url.searchParams.get("q") || "").toLowerCase();
        const page = Math.max(1, Number(url.searchParams.get("page") || 1));
        const pageSize = Math.max(
          1,
          Number(url.searchParams.get("page_size") || 10),
        );
        const filtered = jobs
          .filter((j) => !j.isDelete)
          .filter((j) => j.title.toLowerCase().includes(q));
        const start = (page - 1) * pageSize;
        const paged = filtered.slice(start, start + pageSize);
        return json(route, 200, {
          message: "Daftar lowongan berhasil diambil",
          count: filtered.length,
          next: start + pageSize < filtered.length ? "next" : null,
          previous: page > 1 ? "prev" : null,
          jobs: paged,
        });
      }

      if (method === "POST") {
        const body = request.postDataJSON() as Partial<Vacancy>;
        const created: Vacancy = {
          id: NEW_ID,
          title: body.title ?? "Untitled",
          position: body.position ?? body.title ?? "Untitled",
          companyName: "Dicoding Indonesia",
          companyLogoUrl: null,
          businessSector: "Technology",
          companySize: "50-100 Karyawan",
          jobType: body.jobType ?? "FULL_TIME",
          location: body.location ?? "Bandung",
          isRemote: Boolean(body.isRemote),
          experienceLevel: body.experienceLevel ?? "ONE_TO_THREE",
          description: body.description ?? "",
          candidatesNeeded: Number(body.candidatesNeeded ?? 1),
          salaryMin: body.salaryMin ?? null,
          salaryMax: body.salaryMax ?? null,
          showSalary: Boolean(body.showSalary),
          createdAt: "2026-07-26",
          applyBefore: body.applyBefore ?? "2026-12-30",
          isDelete: false,
        };
        jobs.unshift(created);
        return json(route, 201, {
          message: "Lowongan berhasil dibuat",
          data: created,
        });
      }
    }

    const vacancy = jobs.find((j) => j.id === id);
    if (!vacancy) {
      return json(route, 404, { message: "Lowongan tidak ditemukan" });
    }

    if (method === "GET") {
      return json(route, 200, {
        message: "Detail lowongan berhasil diambil",
        data: vacancy,
      });
    }

    if (method === "PUT" || method === "PATCH") {
      const body = request.postDataJSON() as Partial<Vacancy>;
      Object.assign(vacancy, {
        title: body.title ?? vacancy.title,
        position: body.position ?? vacancy.position,
        jobType: body.jobType ?? vacancy.jobType,
        location: body.location ?? vacancy.location,
        isRemote: body.isRemote ?? vacancy.isRemote,
        experienceLevel: body.experienceLevel ?? vacancy.experienceLevel,
        description: body.description ?? vacancy.description,
        candidatesNeeded: body.candidatesNeeded ?? vacancy.candidatesNeeded,
        salaryMin: body.salaryMin ?? vacancy.salaryMin,
        salaryMax: body.salaryMax ?? vacancy.salaryMax,
        showSalary: body.showSalary ?? vacancy.showSalary,
        applyBefore: body.applyBefore ?? vacancy.applyBefore,
      });
      return json(route, 200, {
        message: "Lowongan berhasil diperbarui",
        data: vacancy,
      });
    }

    if (method === "DELETE") {
      vacancy.isDelete = true;
      return json(route, 204, { message: "Lowongan berhasil dihapus" });
    }

    return route.fallback();
  });
}

async function fillVacancyForm(page: Page, title: string) {
  await page.getByPlaceholder("Masukkan judul lowongan").fill(title);
  await page
    .getByRole("combobox", { name: "Posisi" })
    .fill("Software Engineer");
  await page.getByRole("option", { name: "Software Engineer" }).click();
  await page.getByLabel("Full-Time").check();
  await page
    .getByPlaceholder("Masukkan jumlah kandidat yang dibutuhkan")
    .fill("2");
  await page.locator('input[name="applyBefore"]').fill("2026-12-30");
  await page.getByRole("combobox", { name: "Lokasi" }).fill("Kota Bandung");
  await page.getByRole("option", { name: "Kota Bandung" }).click();
  await page.getByPlaceholder("Minimum").fill("5000000");
  await page.getByLabel("1-3 tahun").check();
}

test.describe("Vacancies public flow", () => {
  test("user opens list, searches by title, and views detail", async ({
    page,
  }) => {
    const jobs = seedJobs();
    await mockVacanciesApi(page, jobs);

    await page.goto("/vacancies");
    await expect(page.getByText("Daftar Pekerjaan Terbaru")).toBeVisible();
    await expect(page.getByText("Product Engineer")).toBeVisible();
    await expect(page.getByText("Frontend Developer")).toBeVisible();

    await page
      .getByPlaceholder("Pekerjaan apa yang sedang kamu cari?")
      .fill("Product");
    await expect(page.getByText("Hasil Pencarian")).toBeVisible();
    await expect(page.getByText("Product Engineer")).toBeVisible();
    await expect(page.getByText("Frontend Developer")).not.toBeVisible();

    await page.getByRole("link", { name: /Product Engineer/i }).click();
    await expect(page).toHaveURL(new RegExp(`/vacancies/${VACANCY_ID}`));
    await expect(
      page.getByRole("heading", { name: "Product Engineer" }),
    ).toBeVisible();
    await expect(page.getByText("Informasi Tambahan")).toBeVisible();
  });
});

test.describe("Vacancies dashboard CRUD", () => {
  test("user creates a vacancy", async ({ page }) => {
    const jobs = seedJobs();
    await mockVacanciesApi(page, jobs);

    await page.goto("/dashboard");
    await expect(
      page.getByRole("heading", { name: "Lowongan Saya" }),
    ).toBeVisible();

    await page.getByRole("link", { name: /Buat lowongan/i }).click();
    await expect(page).toHaveURL(/\/dashboard\/vacancies\/create/);
    await expect(page.getByText("Buat lowongan pekerjaan")).toBeVisible();

    await fillVacancyForm(page, "QA Engineer");
    await page.getByRole("button", { name: "Buat lowongan" }).click();
    await page.getByRole("button", { name: "Ya, buat" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText("QA Engineer")).toBeVisible();
  });

  test("user edits a vacancy", async ({ page }) => {
    const jobs = seedJobs();
    await mockVacanciesApi(page, jobs);

    await page.goto("/dashboard");
    await expect(page.getByText("Product Engineer")).toBeVisible();

    await page
      .locator("article")
      .filter({ hasText: "Product Engineer" })
      .getByRole("link", { name: /Edit/i })
      .click();

    await expect(page).toHaveURL(
      new RegExp(`/dashboard/vacancies/${VACANCY_ID}/edit`),
    );
    await expect(page.getByText("Edit lowongan pekerjaan")).toBeVisible();

    await page
      .getByPlaceholder("Masukkan judul lowongan")
      .fill("Product Engineer Senior");
    await page.getByRole("button", { name: "Simpan perubahan" }).click();
    await page.getByRole("button", { name: "Ya, simpan" }).click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByText("Product Engineer Senior")).toBeVisible();
  });

  test("user deletes a vacancy", async ({ page }) => {
    const jobs = seedJobs();
    await mockVacanciesApi(page, jobs);

    await page.goto("/dashboard");
    await expect(page.getByText("Frontend Developer")).toBeVisible();

    await page
      .locator("article")
      .filter({ hasText: "Frontend Developer" })
      .getByRole("button", { name: /Hapus/i })
      .click();

    await expect(page.getByRole("alertdialog")).toBeVisible();
    await page.getByRole("button", { name: "Ya, hapus" }).click();

    await expect(page.getByRole("alertdialog")).not.toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Frontend Developer" }),
    ).not.toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Product Engineer" }),
    ).toBeVisible();
  });
});
