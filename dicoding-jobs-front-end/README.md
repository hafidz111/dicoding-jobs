# Dicoding Jobs — Frontend

Frontend Next.js untuk technical exercise **Creating and Searching Vacancies on Dicoding Jobs**.

Fitur utama:
- Daftar lowongan + pencarian by title
- Pagination nomor (pola shadcn) — `page` & `q` tersimpan di URL
- Detail lowongan
- Dashboard recruiter (Lowongan Saya) + pagination
- Buat, edit, hapus lowongan (dengan modal konfirmasi)
- Form: combobox posisi & lokasi (ketik / pilih), data kota Indonesia offline
- Loading skeleton, toast error Bahasa Indonesia
- Integrasi data via TanStack Query + REST API backend Django

---

## Tech Stack

- **Next.js** (App Router) + TypeScript
- **Tailwind CSS**
- **TanStack Query**
- **React Hook Form**
- **Playwright** (E2E)
- **Lucide React** (ikon)

---

## Prerequisites

- Node.js **20+** (disarankan LTS)
- npm (atau yarn / pnpm)
- Backend Django berjalan di `http://127.0.0.1:8000` (untuk development)

---

## Setup

```bash
# 1. Clone repository
git clone <URL_REPO_INI>
cd dicoding-jobs-front-end

# 2. Install dependencies
npm install

# 3. Environment (opsional; ada fallback di code)
copy .env.example .env.local   # Windows
# cp .env.example .env.local   # macOS/Linux

# 4. (Opsional) Install browser untuk Playwright
npx playwright install
```

### Environment (`.env.example`)

Salin `.env.example` → `.env.local`, lalu sesuaikan jika perlu:

| Key | Default / contoh | Keterangan |
|-----|------------------|------------|
| `NEXT_PUBLIC_API_BASE_URL` | `http://127.0.0.1:8000/api` | Base URL API backend Django |

Jika variabel tidak di-set, frontend memakai fallback yang sama di `lib/api/vacancies.ts`.

Data diambil lewat `lib/api/vacancies.ts` (`page_size` default **10**).

---

## Menjalankan Frontend (Next.js)

### Development

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).  
Root `/` akan redirect ke `/vacancies`.

### Production build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## Halaman

| Route | Deskripsi |
|---|---|
| `/vacancies` | Daftar lowongan + search + pagination |
| `/vacancies?page=2&q=...` | Halaman & keyword tersimpan di URL (back dari detail tetap di page yang sama) |
| `/vacancies/[id]` | Detail lowongan |
| `/dashboard` | Lowongan Saya (recruiter) + pagination |
| `/dashboard/vacancies/create` | Form buat lowongan |
| `/dashboard/vacancies/[id]/edit` | Form edit lowongan |

---

## Menjalankan Tests

### E2E (Playwright)

Pastikan dependency & browser Playwright terpasang:

```bash
npm install
npx playwright install
```

Jalankan semua E2E:

```bash
npm run test:e2e
```

Perintah setara:

```bash
npx playwright test
```

Mode UI (debug):

```bash
npx playwright test --ui
```

Laporan hasil:

```bash
npx playwright show-report
```

**Skenario** (`e2e/vacancies.spec.ts`):

| # | Test | Alur |
|---|------|------|
| 1 | `user opens list, searches by title, and views detail` | List → search → detail |
| 2 | `user creates a vacancy` | Form buat → konfirmasi **Ya, buat** → muncul di dashboard |
| 3 | `user edits a vacancy` | Edit → konfirmasi **Ya, simpan** → judul ter-update |
| 4 | `user deletes a vacancy` | Hapus → konfirmasi **Ya, hapus** → hilang dari list |

Detail langkah:

1. **List + search + detail**
   - Membuka daftar lowongan dan memastikan judul tampil
   - Mengisi search box; hanya hasil yang cocok yang tampil (`Hasil Pencarian`)
   - Mengklik kartu lowongan dan memastikan URL detail + heading benar
2. **Tambah lowongan**
   - Dari `/dashboard` klik **Buat lowongan**
   - Mengisi form (judul, posisi, tipe, kandidat, tanggal, lokasi, gaji, pengalaman)
   - Submit → redirect ke dashboard → lowongan baru terlihat
3. **Edit lowongan**
   - Dari dashboard klik **Edit** pada salah satu lowongan
   - Mengubah judul → **Simpan perubahan**
   - Kembali ke dashboard dengan judul yang sudah diubah
4. **Hapus lowongan**
   - Dari dashboard klik **Hapus** → accept dialog konfirmasi
   - Lowongan tidak lagi tampil di list

> Catatan: API di-mock lewat `page.route` (in-memory store) supaya E2E tidak bergantung pada seed DB backend.  
> `playwright.config.ts` otomatis menjalankan `npm run dev` sebagai `webServer` jika server belum jalan.

---

## Struktur Folder

```text
app/                  # Routes (App Router)
components/
  ui/                 # Button, Combobox, ConfirmDialog, Skeleton, pagination, …
  vacancy/            # List, card, detail, form, empty state
data/                 # indonesian-cities.json (kota offline)
hooks/                # TanStack Query hooks
lib/api/              # API client + error messages ID
e2e/                  # Playwright E2E
public/               # Assets
types/                # TypeScript types
```

---

## Scripts

| Script | Perintah |
|---|---|
| Dev server | `npm run dev` |
| Build | `npm run build` |
| Production | `npm start` |
| Lint | `npm run lint` |
| E2E tests | `npm run test:e2e` |
