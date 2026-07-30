"use client";

import { use, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { VacancyHero, HeroPill } from "@/components/vacancy/VacancyHero";
import {
  VacancyForm,
  formValuesToInput,
  vacancyToFormValues,
  type VacancyFormValues,
} from "@/components/vacancy/VacancyForm";
import { EmptyState } from "@/components/vacancy/EmptyState";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { VacancyFormSkeleton } from "@/components/ui/Skeleton";
import { useToastOnError } from "@/hooks/useToastOnError";
import { useVacancy } from "@/hooks/useVacancy";
import { updateVacancy } from "@/lib/api/vacancies";
import { vacancyKeys } from "@/lib/query/keys";
import { useToast } from "@/components/ui/Toast";
import { getErrorMessage } from "@/lib/api/errors";

export default function EditVacancyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const queryClient = useQueryClient();
  const toast = useToast();
  const { data, isLoading, isError, error } = useVacancy(id);
  const [pending, setPending] = useState<VacancyFormValues | null>(null);

  useToastOnError(isError, error, "Gagal memuat lowongan");

  const update = useMutation({
    mutationFn: (values: VacancyFormValues) =>
      updateVacancy(id, formValuesToInput(values)),
    onSuccess: (res) => {
      toast.success(res.message);
      setPending(null);
      queryClient.invalidateQueries({ queryKey: vacancyKeys.all });
      queryClient.invalidateQueries({ queryKey: vacancyKeys.detail(id) });
      router.push("/dashboard");
    },
    onError: (err: Error) => {
      toast.error(getErrorMessage(err, "Gagal memperbarui lowongan"));
    },
  });

  const closeDialog = useCallback(() => {
    if (!update.isPending) setPending(null);
  }, [update.isPending]);

  if (isLoading) {
    return <VacancyFormSkeleton />;
  }

  if (isError || !data) {
    return (
      <EmptyState variant="empty" createHref="/dashboard/vacancies/create" />
    );
  }

  return (
    <>
      <VacancyHero
        label={null}
        title={
          <span className="inline-flex flex-wrap items-center gap-x-2">
            Edit lowongan pekerjaan
            <HeroPill />
          </span>
        }
        description={
          <>
            <p>
              Dicoding Jobs menghubungkan industri dengan talenta yang tepat.
            </p>
            <p>Mencari tim baru tidak harus melelahkan dan boros biaya.</p>
          </>
        }
      />

      <VacancyForm
        mode="edit"
        formKey={id}
        initialValues={vacancyToFormValues(data)}
        isSubmitting={update.isPending}
        onSubmit={setPending}
      />

      <ConfirmDialog
        open={pending != null}
        tone="primary"
        title="Simpan perubahan?"
        description={
          pending
            ? `Perubahan pada lowongan “${pending.title}” akan disimpan dan langsung terlihat oleh kandidat.`
            : ""
        }
        confirmLabel="Ya, simpan"
        cancelLabel="Periksa lagi"
        loading={update.isPending}
        onCancel={closeDialog}
        onConfirm={() => {
          if (pending) update.mutate(pending);
        }}
      />
    </>
  );
}
