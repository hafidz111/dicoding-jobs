# Dicoding Jobs

Full-stack technical exercise untuk membuat, menampilkan, mencari, memperbarui, dan menghapus lowongan pekerjaan.

## Tech Stack

- Backend: Python 3.13, Django 4.2, Django REST Framework, SQLite
- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS, TanStack Query
- Testing: Django TestCase/API TestCase dan Playwright

## Struktur Project

```text
.
├── dicoding-jobs-back-end/   # REST API Django
└── dicoding-jobs-front-end/  # Web app Next.js
```

Dokumentasi lebih rinci tersedia pada README di masing-masing folder.

## Prasyarat

- Python 3.13+
- Pipenv
- Node.js 20+
- npm

## Menjalankan Backend

```bash
cd dicoding-jobs-back-end
pipenv install
```

Salin konfigurasi environment:

```powershell
Copy-Item .env.example .env
```

Jalankan migrasi dan server:

```bash
pipenv run python manage.py migrate
pipenv run python manage.py runserver
```

Backend tersedia di `http://127.0.0.1:8000`.

Untuk mengisi data contoh:

```bash
pipenv run python manage.py seed_vacancies --clear --count 50
```

## Menjalankan Frontend

Buka terminal lain:

```bash
cd dicoding-jobs-front-end
npm install
```

Salin konfigurasi environment:

```powershell
Copy-Item .env.example .env.local
```

Jalankan development server:

```bash
npm run dev
```

Frontend tersedia di `http://localhost:3000`.

## API

Base URL: `http://127.0.0.1:8000/api`

| Method | Endpoint | Deskripsi |
| --- | --- | --- |
| `GET` | `/vacancies/` | Daftar lowongan |
| `GET` | `/vacancies/?q={title}` | Cari lowongan berdasarkan judul |
| `GET` | `/vacancies/{id}/` | Detail lowongan |
| `POST` | `/vacancies/` | Buat lowongan |
| `PUT` / `PATCH` | `/vacancies/{id}/` | Perbarui lowongan |
| `DELETE` | `/vacancies/{id}/` | Soft-delete lowongan |

## Halaman Frontend

| Route | Deskripsi |
| --- | --- |
| `/vacancies` | Daftar dan pencarian lowongan |
| `/vacancies/[id]` | Detail lowongan |
| `/dashboard` | Daftar lowongan recruiter |
| `/dashboard/vacancies/create` | Buat lowongan |
| `/dashboard/vacancies/[id]/edit` | Edit lowongan |

## Menjalankan Test

### Backend: unit dan integration test

```bash
cd dicoding-jobs-back-end
pipenv run python manage.py test dicoding_jobs_app
```

### Frontend: end-to-end test

```bash
cd dicoding-jobs-front-end
npm install
npx playwright install
npm run test:e2e
```

Playwright menguji alur membuka daftar lowongan, mencari berdasarkan judul, melihat detail, dan mengelola lowongan melalui dashboard.

## Production Build

```bash
cd dicoding-jobs-front-end
npm run build
npm start
```

## Environment Variables

Backend (`dicoding-jobs-back-end/.env`):

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`
- `DJANGO_ALLOWED_HOSTS`
- `CORS_ALLOWED_ORIGINS`

Frontend (`dicoding-jobs-front-end/.env.local`):

- `NEXT_PUBLIC_API_BASE_URL` (default: `http://127.0.0.1:8000/api`)

Jangan commit file environment yang berisi konfigurasi lokal atau rahasia.
