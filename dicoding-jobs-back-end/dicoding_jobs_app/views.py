from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Vacancy
from .serializers import VacancySerializer
from .pagination import VacancyPagination


class VacancyViewSet(viewsets.ModelViewSet):
    serializer_class = VacancySerializer
    pagination_class = VacancyPagination
    http_method_names = ["get", "post", "put", "patch", "delete", "head", "options"]

    def get_queryset(self):
        if self.action == "retrieve":
            # Soft-deleted tetap bisa dilihat di detail (kontrak API exercise).
            return Vacancy.objects.all().order_by("-created_at")
        if self.action in ("update", "partial_update", "destroy"):
            return Vacancy.objects.alive().order_by("-created_at")

        qs = Vacancy.objects.listed().order_by("-created_at")
        q = self.request.query_params.get("q")
        if q:
            qs = qs.filter(title__icontains=q)
        return qs

    def retrieve(self, request, *args, **kwargs):
        vacancy = self.get_object()
        serializer = self.get_serializer(vacancy)
        return Response(
            {
                "message": "Detail lowongan berhasil diambil",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {
                    "message": "Gagal membuat lowongan",
                    "errors": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer.save()
        return Response(
            {
                "message": "Lowongan berhasil dibuat",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )

    def update(self, request, *args, **kwargs):
        partial = kwargs.pop("partial", False)
        vacancy = self.get_object()
        serializer = self.get_serializer(vacancy, data=request.data, partial=partial)
        if not serializer.is_valid():
            return Response(
                {
                    "message": "Gagal memperbarui lowongan",
                    "errors": serializer.errors,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        serializer.save()
        return Response(
            {
                "message": "Lowongan berhasil diperbarui",
                "data": serializer.data,
            },
            status=status.HTTP_200_OK,
        )

    def partial_update(self, request, *args, **kwargs):
        kwargs["partial"] = True
        return self.update(request, *args, **kwargs)

    def destroy(self, request, *args, **kwargs):
        vacancy = self.get_object()
        vacancy.is_delete = True
        vacancy.save(update_fields=["is_delete", "updated_at"])
        return Response(
            {"message": "Lowongan berhasil dihapus"},
            status=status.HTTP_204_NO_CONTENT,
        )
