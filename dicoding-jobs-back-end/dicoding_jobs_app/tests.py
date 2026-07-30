from datetime import timedelta

from django.test import TestCase
from django.utils import timezone
from rest_framework import status
from rest_framework.test import APITestCase

from .models import Vacancy
from .serializers import VacancySerializer
from .sanitize import sanitize_html


def _today():
    return timezone.localdate()


def _future(days=30):
    return _today() + timedelta(days=days)


def _past(days=1):
    return _today() - timedelta(days=days)


def _vacancy_payload(**overrides):
    data = {
        "title": "Product Engineer",
        "position": "Product Engineer",
        "jobType": "FULL_TIME",
        "location": "Bandung",
        "isRemote": False,
        "experienceLevel": "ONE_TO_THREE",
        "description": "<p>Bangun produk Dicoding</p>",
        "candidatesNeeded": 1,
        "showSalary": False,
        "applyBefore": _future().isoformat(),
    }
    data.update(overrides)
    return data


def _create_vacancy(**overrides):
    defaults = {
        "title": "Product Engineer",
        "position": "Product Engineer",
        "job_type": Vacancy.JobType.FULL_TIME,
        "location": "Bandung",
        "is_remote": False,
        "experience_level": Vacancy.ExperienceLevel.ONE_TO_THREE,
        "description": "<p>Bangun produk Dicoding</p>",
        "candidates_needed": 1,
        "show_salary": False,
        "apply_before": _future(),
    }
    defaults.update(overrides)
    return Vacancy.objects.create(**defaults)


# --- Unit tests -------------------------------------------------------------

class VacancyModelTest(TestCase):
    def test_str_returns_title(self):
        vacancy = _create_vacancy(title="Backend Engineer")
        self.assertEqual(str(vacancy), "Backend Engineer")

    def test_default_company_and_soft_delete(self):
        vacancy = _create_vacancy()
        self.assertEqual(vacancy.company_name, "Dicoding Indonesia")
        self.assertFalse(vacancy.is_delete)
        self.assertFalse(vacancy.is_remote)
        self.assertEqual(vacancy.candidates_needed, 1)

    def test_job_type_and_experience_choices(self):
        vacancy = _create_vacancy(
            job_type=Vacancy.JobType.INTERN,
            experience_level=Vacancy.ExperienceLevel.LESS_THAN_ONE,
        )
        self.assertEqual(vacancy.job_type, "INTERN")
        self.assertEqual(vacancy.experience_level, "LESS_THAN_ONE")


class VacancyManagerTest(TestCase):
    def setUp(self):
        self.active = _create_vacancy(title="Active Job")
        self.expired = _create_vacancy(title="Expired Job", apply_before=_past())
        self.deleted = _create_vacancy(title="Deleted Job", is_delete=True)

    def test_alive_excludes_soft_deleted(self):
        titles = list(Vacancy.objects.alive().values_list("title", flat=True))
        self.assertIn("Active Job", titles)
        self.assertIn("Expired Job", titles)
        self.assertNotIn("Deleted Job", titles)

    def test_listed_excludes_expired_and_deleted(self):
        titles = list(Vacancy.objects.listed().values_list("title", flat=True))
        self.assertIn("Active Job", titles)
        self.assertNotIn("Expired Job", titles)
        self.assertNotIn("Deleted Job", titles)

    def test_listed_includes_apply_before_today(self):
        today_job = _create_vacancy(title="Closes Today", apply_before=_today())
        self.assertTrue(Vacancy.objects.listed().filter(pk=today_job.pk).exists())


class VacancySerializerValidationTest(TestCase):
    def test_salary_min_greater_than_max_is_invalid(self):
        serializer = VacancySerializer(
            data=_vacancy_payload(
                showSalary=True,
                salaryMin=10_000_000,
                salaryMax=5_000_000,
            )
        )
        self.assertFalse(serializer.is_valid())
        self.assertIn("salaryMax", serializer.errors)

    def test_valid_salary_range(self):
        serializer = VacancySerializer(
            data=_vacancy_payload(
                showSalary=True,
                salaryMin=5_000_000,
                salaryMax=10_000_000,
            )
        )
        self.assertTrue(serializer.is_valid(), serializer.errors)

    def test_candidates_needed_must_be_at_least_one(self):
        serializer = VacancySerializer(data=_vacancy_payload(candidatesNeeded=0))
        self.assertFalse(serializer.is_valid())
        self.assertIn("candidatesNeeded", serializer.errors)

    def test_invalid_job_type_rejected(self):
        serializer = VacancySerializer(data=_vacancy_payload(jobType="FREELANCE"))
        self.assertFalse(serializer.is_valid())
        self.assertIn("jobType", serializer.errors)

    def test_description_html_is_sanitized(self):
        serializer = VacancySerializer(
            data=_vacancy_payload(
                description='<p>ok</p><script>alert(1)</script><img src=x onerror="alert(1)">'
            )
        )
        self.assertTrue(serializer.is_valid(), serializer.errors)
        self.assertNotIn("<script>", serializer.validated_data["description"])
        self.assertNotIn("onerror", serializer.validated_data["description"])
        self.assertIn("<p>ok</p>", serializer.validated_data["description"])


class SanitizeHtmlTest(TestCase):
    def test_strips_script_and_event_handlers(self):
        cleaned = sanitize_html(
            '<img src=x onerror="alert(1)"><script>alert(1)</script><p>ok</p>'
        )
        self.assertNotIn("<script>", cleaned)
        self.assertNotIn("onerror", cleaned)
        self.assertIn("<p>ok</p>", cleaned)


# --- Integration tests ------------------------------------------------------

class VacancyAPIIntegrationTest(APITestCase):
    def setUp(self):
        self.product = _create_vacancy(title="Product Engineer")
        self.frontend = _create_vacancy(title="Frontend Developer")
        self.expired = _create_vacancy(title="Expired Job", apply_before=_past())
        self.deleted = _create_vacancy(title="Deleted Job", is_delete=True)

    def test_list_returns_active_vacancies_only(self):
        response = self.client.get("/api/vacancies/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["message"], "Daftar lowongan berhasil diambil")
        titles = [job["title"] for job in response.data["jobs"]]
        self.assertIn("Product Engineer", titles)
        self.assertIn("Frontend Developer", titles)
        self.assertNotIn("Expired Job", titles)
        self.assertNotIn("Deleted Job", titles)

    def test_search_by_title(self):
        response = self.client.get("/api/vacancies/", {"q": "Product"})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        titles = [job["title"] for job in response.data["jobs"]]
        self.assertEqual(titles, ["Product Engineer"])

    def test_retrieve_detail(self):
        response = self.client.get(f"/api/vacancies/{self.product.id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["message"], "Detail lowongan berhasil diambil")
        self.assertEqual(response.data["data"]["title"], "Product Engineer")
        self.assertEqual(response.data["data"]["id"], str(self.product.id))
        self.assertIn("_links", response.data["data"])

    def test_retrieve_not_found(self):
        response = self.client.get(
            "/api/vacancies/00000000-0000-0000-0000-000000000000/"
        )
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertEqual(response.data["message"], "Lowongan tidak ditemukan")

    def test_create_vacancy(self):
        response = self.client.post(
            "/api/vacancies/",
            _vacancy_payload(title="QA Engineer", position="QA Engineer"),
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["message"], "Lowongan berhasil dibuat")
        self.assertEqual(response.data["data"]["title"], "QA Engineer")
        self.assertTrue(Vacancy.objects.filter(title="QA Engineer").exists())

    def test_create_invalid_returns_400(self):
        response = self.client.post(
            "/api/vacancies/",
            _vacancy_payload(candidatesNeeded=0),
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(response.data["message"], "Gagal membuat lowongan")
        self.assertIn("errors", response.data)

    def test_update_vacancy(self):
        payload = _vacancy_payload(
            title="Product Engineer Updated",
            position="Senior Product Engineer",
        )
        response = self.client.put(
            f"/api/vacancies/{self.product.id}/",
            payload,
            format="json",
        )
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["message"], "Lowongan berhasil diperbarui")
        self.assertEqual(response.data["data"]["title"], "Product Engineer Updated")
        self.product.refresh_from_db()
        self.assertEqual(self.product.title, "Product Engineer Updated")
        self.assertEqual(self.product.position, "Senior Product Engineer")

    def test_soft_delete_hides_from_list(self):
        response = self.client.delete(f"/api/vacancies/{self.frontend.id}/")
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(response.data["message"], "Lowongan berhasil dihapus")

        list_response = self.client.get("/api/vacancies/")
        titles = [job["title"] for job in list_response.data["jobs"]]
        self.assertNotIn("Frontend Developer", titles)

        detail = self.client.get(f"/api/vacancies/{self.frontend.id}/")
        self.assertEqual(detail.status_code, status.HTTP_200_OK)
        self.assertTrue(detail.data["data"]["isDelete"])
