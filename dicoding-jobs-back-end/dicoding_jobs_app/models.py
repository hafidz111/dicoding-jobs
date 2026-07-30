from django.utils import timezone
from django.db import models
import uuid


class VacancyQuerySet(models.QuerySet):
    def alive(self):
        return self.filter(is_delete=False)

    def listed(self):
        return self.alive().filter(apply_before__gte=timezone.localdate())


class VacancyManager(models.Manager):
    def get_queryset(self):
        return VacancyQuerySet(self.model, using=self._db)

    def alive(self):
        return self.get_queryset().alive()

    def listed(self):
        return self.get_queryset().listed()


class Vacancy(models.Model):
    class JobType(models.TextChoices):
        FULL_TIME = "FULL_TIME"
        PART_TIME = "PART_TIME"
        CONTRACT = "CONTRACT"
        INTERN = "INTERN"

    class ExperienceLevel(models.TextChoices):
        LESS_THAN_ONE = "LESS_THAN_ONE"
        ONE_TO_THREE = "ONE_TO_THREE"
        FOUR_TO_FIVE = "FOUR_TO_FIVE"
        SIX_TO_TEN = "SIX_TO_TEN"
        MORE_THAN_TEN = "MORE_THAN_TEN"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    title = models.CharField(max_length=255)
    company_name = models.CharField(max_length=255, default="Dicoding Indonesia")
    company_logo_url = models.URLField(blank=True, null=True)
    business_sector = models.CharField(max_length=255, default="Technology")
    company_size = models.CharField(max_length=255, default="50-100 Karyawan")
    job_type = models.CharField(max_length=32, choices=JobType.choices)
    location = models.CharField(max_length=255)
    is_remote = models.BooleanField(default=False)
    position = models.CharField(max_length=255)
    experience_level = models.CharField(max_length=32, choices=ExperienceLevel.choices)
    description = models.TextField()
    candidates_needed = models.PositiveIntegerField(default=1)
    salary_min = models.PositiveBigIntegerField(blank=True, null=True)
    salary_max = models.PositiveBigIntegerField(blank=True, null=True)
    show_salary = models.BooleanField(default=False)
    apply_before = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_delete = models.BooleanField(default=False)

    objects = VacancyManager()

    class Meta:
        indexes = [
            models.Index(fields=["is_delete", "apply_before"]),
            models.Index(fields=["title"]),
        ]

    def __str__(self):
        return self.title
