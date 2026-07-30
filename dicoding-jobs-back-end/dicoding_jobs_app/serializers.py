from rest_framework import serializers
from .models import Vacancy
from .sanitize import sanitize_html


class VacancySerializer(serializers.ModelSerializer):
    id = serializers.CharField(read_only=True)
    companyName = serializers.CharField(source="company_name", required=False)
    companyLogoUrl = serializers.URLField(
        source="company_logo_url", required=False, allow_null=True, allow_blank=True
    )
    businessSector = serializers.CharField(source="business_sector", required=False)
    companySize = serializers.CharField(source="company_size", required=False)
    jobType = serializers.ChoiceField(source="job_type", choices=Vacancy.JobType.choices)
    isRemote = serializers.BooleanField(source="is_remote")
    experienceLevel = serializers.ChoiceField(
        source="experience_level",
        choices=Vacancy.ExperienceLevel.choices,
    )
    description = serializers.CharField()
    candidatesNeeded = serializers.IntegerField(source="candidates_needed", min_value=1)
    salaryMin = serializers.IntegerField(
        source="salary_min", required=False, allow_null=True
    )
    salaryMax = serializers.IntegerField(
        source="salary_max", required=False, allow_null=True
    )
    showSalary = serializers.BooleanField(source="show_salary")
    applyBefore = serializers.DateField(source="apply_before")
    createdAt = serializers.DateTimeField(
        source="created_at", read_only=True, format="%Y-%m-%d"
    )
    position = serializers.CharField(required=True, max_length=255)
    isDelete = serializers.BooleanField(source="is_delete", read_only=True)
    _links = serializers.SerializerMethodField()

    def get__links(self, obj):
        request = self.context.get("request")
        if not request:
            return {}
        detail = request.build_absolute_uri(f"/api/vacancies/{obj.id}/")
        collection = request.build_absolute_uri("/api/vacancies/")
        return {
            "self": {"href": detail},
            "collection": {"href": collection},
            "update": {"href": detail, "method": "PUT"},
            "delete": {"href": detail, "method": "DELETE"},
        }

    class Meta:
        model = Vacancy
        fields = [
            "id",
            "title",
            "position",
            "companyName",
            "companyLogoUrl",
            "businessSector",
            "companySize",
            "jobType",
            "location",
            "isRemote",
            "experienceLevel",
            "description",
            "candidatesNeeded",
            "salaryMin",
            "salaryMax",
            "showSalary",
            "createdAt",
            "applyBefore",
            "isDelete",
            "_links",
        ]

    def validate(self, attrs):
        salary_min = attrs.get("salary_min")
        salary_max = attrs.get("salary_max")
        if salary_min is not None and salary_max is not None and salary_min > salary_max:
            raise serializers.ValidationError(
                {"salaryMax": "salaryMax harus >= salaryMin"}
            )
        return attrs

    def validate_description(self, value):
        return sanitize_html(value)
