# Dicoding Jobs — Backend

REST API backend (Django + Django REST Framework)

Fitur:
- Create, list, detail, update, dan soft-delete lowongan
- Validasi request via serializers (salary, candidates, jobType, dll.)
- Pagination default **10** per halaman (`page_size`, max `50`)
- Search by title (`?q=`)
- HATEOAS (`_links`) pada setiap resource
- Soft delete (`is_delete`) — data tidak hilang permanen
- Seed command: minimal **50** lowongan beragam
- CORS untuk frontend Next.js (`http://localhost:3000`)
- Unit + integration tests

---

## Tech Stack

- **Python** 3.13
- **Django** 4.2
- **Django REST Framework**
- **django-cors-headers**
- **SQLite** (default)
- **Pipenv** (dependency management)

---

## Prerequisites

- Python **3.13+**
- [Pipenv](https://pipenv.pypa.io/) (`pip install pipenv`)

---

## Setup

```bash
# 1. Clone repository
git clone <URL_REPO_INI>
cd dicoding-jobs-back-end

# 2. Install dependencies
pipenv install

# 3. Environment (opsional; ada default di settings)
copy .env.example .env   # Windows
# cp .env.example .env   # macOS/Linux

# 4. Aktifkan virtualenv (opsional)
pipenv shell

# 5. Jalankan migrations
pipenv run python manage.py migrate

# 6. (Opsional) Seed data demo
pipenv run python manage.py seed_vacancies --clear --count 50
```

### Environment (`.env.example`)

Salin `.env.example` → `.env`, lalu sesuaikan:

| Key | Default / contoh | Keterangan |
|-----|------------------|------------|
| `DJANGO_SECRET_KEY` | `change-me-in-production` | Generate sendiri (random). Lokal boleh placeholder; production wajib diganti |
| `DJANGO_DEBUG` | `True` | `True` untuk development; `False` di production |
| `DJANGO_ALLOWED_HOSTS` | `localhost,127.0.0.1` | Host yang diizinkan, dipisah koma |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:3000`, … | Origin frontend yang diizinkan CORS, dipisah koma |

Generate secret key (contoh):

```bash
pipenv run python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

Database SQLite dibuat otomatis sebagai `db.sqlite3`.
---

## Menjalankan Backend (Django)

### Development

```bash
pipenv run python manage.py runserver
```

API: [http://127.0.0.1:8000](http://127.0.0.1:8000)  
Browsable API: [http://127.0.0.1:8000/api/vacancies/](http://127.0.0.1:8000/api/vacancies/)

### Admin (opsional)

```bash
pipenv run python manage.py createsuperuser
```

Buka [http://127.0.0.1:8000/admin/](http://127.0.0.1:8000/admin/).

---

## API Endpoints

Base URL: `http://127.0.0.1:8000/api`

| Method | Endpoint | Deskripsi | Status sukses |
|--------|----------|-----------|---------------|
| `GET` | `/vacancies/` | List lowongan (paginated) | `200` |
| `GET` | `/vacancies/?q=&page=&page_size=` | Search + pagination | `200` |
| `GET` | `/vacancies/{id}/` | Detail by UUID | `200` |
| `POST` | `/vacancies/` | Buat lowongan | `201` |
| `PUT` / `PATCH` | `/vacancies/{id}/` | Update lowongan | `200` |
| `DELETE` | `/vacancies/{id}/` | Soft delete | `204` |

### Query params (list)

| Param | Default | Keterangan |
|-------|---------|------------|
| `q` | — | Filter title (case-insensitive) |
| `page` | `1` | Halaman |
| `page_size` | `10` | Ukuran halaman (max `50`) |

### Contoh list response

```json
{
  "message": "Daftar lowongan berhasil diambil",
  "count": 50,
  "next": "http://127.0.0.1:8000/api/vacancies/?page=2",
  "previous": null,
  "jobs": []
}
```

### Envelope response (detail / create / update)

```json
{
  "message": "Lowongan berhasil dibuat",
  "data": { "...": "vacancy fields" }
}
```

Delete sukses (`204`):

```json
{
  "message": "Lowongan berhasil dihapus"
}
```

Validasi gagal (`400`): `{ "message": "...", "errors": { ... } }`

### Contoh body create / update

```json
{
  "title": "Product Engineer",
  "position": "Product Engineer",
  "jobType": "FULL_TIME",
  "candidatesNeeded": 1,
  "applyBefore": "2026-12-30",
  "location": "Kota Bandung",
  "isRemote": false,
  "description": "<p>Deskripsi pekerjaan</p>",
  "experienceLevel": "ONE_TO_THREE",
  "showSalary": false,
  "salaryMin": null,
  "salaryMax": null
}
```

`jobType`: `FULL_TIME` | `PART_TIME` | `CONTRACT` | `INTERN`

### Status & perilaku penting

| Kondisi | Status | Body |
|---------|--------|------|
| Validasi gagal (create/update) | `400` | `{ "message", "errors" }` |
| Detail / update / delete tidak ditemukan | `404` | `{ "message": "Lowongan tidak ditemukan" }` |
| Soft delete sukses | `204` | `{ "message": "Lowongan berhasil dihapus" }` |

- List hanya menampilkan `is_delete=false` dan `apply_before` belum lewat.
- Soft-deleted job **masih bisa** diakses lewat `GET /vacancies/{id}/` (`isDelete: true`).
- Setiap resource menyertakan `_links` (HATEOAS) dan `isDelete`.

---

## Seed data

```bash
# Buat 50 lowongan beragam (default)
pipenv run python manage.py seed_vacancies

# Jumlah custom
pipenv run python manage.py seed_vacancies --count 50

# Hapus semua lalu seed ulang
pipenv run python manage.py seed_vacancies --clear --count 50
```

Seed mencakup variasi: perusahaan, sektor, lokasi, tipe kerja, pengalaman, gaji, tanggal aktif, dan deskripsi.

---

## Integrasi Frontend

Frontend (`dicoding-jobs-front-end`) di `http://localhost:3000` sudah diizinkan via CORS.

---

## Struktur Folder

```text
dicoding-jobs-back-end/
├── dicoding_job_project/          # settings, root urls
├── dicoding_jobs_app/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   ├── pagination.py
│   ├── tests.py
│   └── management/commands/
│       └── seed_vacancies.py      # seed 50+ lowongan
├── manage.py
├── Pipfile
└── README.md
```

---

## Menjalankan Tests

```bash
pipenv run python manage.py test dicoding_jobs_app

# Atau via venv
python manage.py test dicoding_jobs_app
```

**Cakupan** (`dicoding_jobs_app/tests.py`):

### Unit — Model (`VacancyModelTest`)

| Test | Apa yang dicek |
|------|----------------|
| `test_str_returns_title` | `__str__` mengembalikan `title` |
| `test_default_company_and_soft_delete` | Default company, `is_delete`, `is_remote`, `candidates_needed` |
| `test_job_type_and_experience_choices` | Choices tersimpan benar |

### Unit — Manager (`VacancyManagerTest`)

| Test | Apa yang dicek |
|------|----------------|
| `test_alive_excludes_soft_deleted` | `alive()` sembunyikan `is_delete` |
| `test_listed_excludes_expired_and_deleted` | `listed()` sembunyikan expired + deleted |
| `test_listed_includes_apply_before_today` | Deadline hari ini masih listed |

### Unit — Serializer / helper (`VacancySerializerValidationTest`, `SanitizeHtmlTest`)

| Test | Apa yang dicek |
|------|----------------|
| `test_salary_min_greater_than_max_is_invalid` | `salaryMin > salaryMax` → error |
| `test_valid_salary_range` | Range gaji valid |
| `test_candidates_needed_must_be_at_least_one` | `candidatesNeeded=0` → invalid |
| `test_invalid_job_type_rejected` | `jobType` di luar choices → invalid |
| `test_description_html_is_sanitized` | HTML berbahaya dibersihkan |
| `test_strips_script_and_event_handlers` | Helper `sanitize_html` |

### Integration — API (`VacancyAPIIntegrationTest`)

| Test | Apa yang dicek |
|------|----------------|
| `test_list_returns_active_vacancies_only` | List hanya job aktif |
| `test_search_by_title` | Filter `?q=` |
| `test_retrieve_detail` | Detail + envelope + `_links` |
| `test_retrieve_not_found` | `404` |
| `test_create_vacancy` | `201` + tersimpan DB |
| `test_create_invalid_returns_400` | `400` + `errors` |
| `test_update_vacancy` | `PUT` update + persist DB |
| `test_soft_delete_hides_from_list` | `DELETE` → `204` + message, hilang dari list |

---

## Scripts

| Aksi | Perintah |
|------|----------|
| Install deps | `pipenv install` |
| Migrate | `pipenv run python manage.py migrate` |
| Makemigrations | `pipenv run python manage.py makemigrations` |
| Run server | `pipenv run python manage.py runserver` |
| Seed 50 lowongan | `pipenv run python manage.py seed_vacancies` |
| Seed ulang | `pipenv run python manage.py seed_vacancies --clear` |
| Run tests | `pipenv run python manage.py test dicoding_jobs_app` |
| Superuser | `pipenv run python manage.py createsuperuser` |
