"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { VacancyHero, HeroPill } from "@/components/vacancy/VacancyHero";
import {
  VacancyForm,
  formValuesToInput,
  type VacancyFormValues,
} from "@/components/vacancy/VacancyForm";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { createVacancy } from "@/lib/api/vacancies";
import { vacancyKeys } from "@/lib/query/keys";
import { useToast } from "@/components/ui/Toast";
import { getErrorMessage } from "@/lib/api/errors";

export default function CreateVacancyPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const toast = useToast();
  const [pending, setPending] = useState<VacancyFormValues | null>(null);

  const create = useMutation({
    mutationFn: createVacancy,
    onSuccess: (res) => {
      toast.success(res.message);
      setPending(null);
      queryClient.invalidateQueries({ queryKey: vacancyKeys.all });
      router.push("/dashboard");
    },
    onError: (err: Error) => {
      toast.error(getErrorMessage(err, "Gagal membuat lowongan"));
    },
  });

  const closeDialog = useCallback(() => {
    if (!create.isPending) setPending(null);
  }, [create.isPending]);

  return (
    <>
      <VacancyHero
        label={null}
        title={
          <span className="inline-flex flex-wrap items-center gap-x-2">
            Buat lowongan pekerjaan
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
        mode="create"
        isSubmitting={create.isPending}
        onSubmit={setPending}
      />

      <ConfirmDialog
        open={pending != null}
        tone="primary"
        title="Buat lowongan ini?"
        description={
          pending
            ? `Lowongan “${pending.title}” akan dipublikasikan dan muncul di daftar lowongan.`
            : ""
        }
        confirmLabel="Ya, buat"
        cancelLabel="Periksa lagi"
        loading={create.isPending}
        onCancel={closeDialog}
        onConfirm={() => {
          if (pending) create.mutate(formValuesToInput(pending));
        }}
      />
    </>
  );
}
