"use client";

import Link from "next/link";
import { Controller, useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Combobox } from "@/components/ui/Combobox";
import { FieldError, FieldLabel } from "@/components/ui/FieldLabel";
import { Input } from "@/components/ui/Input";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { formatSalaryInput, parseSalaryInput } from "@/lib/utils/formatSalary";
import {
  experienceOptions,
  jobTypeOptions,
  positionOptions,
} from "@/lib/utils/labels";
import { htmlToPlainText } from "@/lib/utils/sanitizeHtml";
import {
  emptyVacancyFormValues,
  formValuesToInput,
  isApplyBeforeValid,
  todayDateString,
  vacancyToFormValues,
  type VacancyFormValues,
} from "@/lib/vacancy/form";
import indonesianCities from "@/data/indonesian-cities.json";

export type { VacancyFormValues };
export { formValuesToInput, vacancyToFormValues };

const cities = indonesianCities as string[];

type Props = {
  mode: "create" | "edit";
  formKey?: string;
  initialValues?: VacancyFormValues;
  isSubmitting?: boolean;
  onSubmit: (values: VacancyFormValues) => void;
};

export function VacancyForm({
  mode,
  formKey,
  initialValues,
  isSubmitting,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    getValues,
    control,
    formState: { errors },
  } = useForm<VacancyFormValues>({
    defaultValues: initialValues ?? emptyVacancyFormValues,
    mode: "onBlur",
  });

  const showSalary = useWatch({ control, name: "showSalary" });
  const isRemote = useWatch({ control, name: "isRemote" });

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 md:px-6">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-7"
        key={formKey ?? mode}
      >
        <div>
          <FieldLabel required>Judul lowongan</FieldLabel>
          <Input
            placeholder="Masukkan judul lowongan"
            {...register("title", {
              required: "Judul wajib diisi",
              validate: (v) => {
                const t = v.trim();
                if (t.length < 3) return "Judul minimal 3 karakter";
                if (t.length > 200) return "Judul maksimal 200 karakter";
                return true;
              },
            })}
          />
          <p className="mt-1.5 text-xs text-muted">
            Contoh: Android Native Developer
          </p>
          <FieldError message={errors.title?.message} />
        </div>

        <div>
          <FieldLabel required>Posisi</FieldLabel>
          <Controller
            name="position"
            control={control}
            rules={{
              required: "Posisi wajib diisi",
              validate: (v) => v.trim().length > 0 || "Posisi wajib diisi",
            }}
            render={({ field }) => (
              <Combobox
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                options={positionOptions}
                placeholder="Ketik atau pilih posisi"
                aria-label="Posisi"
              />
            )}
          />
          <FieldError message={errors.position?.message} />
        </div>

        <div>
          <FieldLabel required>Tipe pekerjaan</FieldLabel>
          <div className="space-y-2">
            {jobTypeOptions.map((type) => (
              <label
                key={type.value}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <input
                  type="radio"
                  value={type.value}
                  {...register("jobType", {
                    required: "Pilih tipe pekerjaan",
                  })}
                />
                {type.label}
              </label>
            ))}
          </div>
          <FieldError message={errors.jobType?.message} />
        </div>

        <div>
          <FieldLabel required>Kandidat yang dibutuhkan</FieldLabel>
          <Input
            type="text"
            inputMode="numeric"
            placeholder="Masukkan jumlah kandidat yang dibutuhkan"
            {...register("candidatesNeeded", {
              required: "Masukkan jumlah kandidat yang valid",
              pattern: {
                value: /^[1-9]\d*$/,
                message: "Masukkan jumlah kandidat yang valid",
              },
              validate: (v) => {
                const n = Number(v);
                if (!Number.isInteger(n) || n < 1) {
                  return "Masukkan jumlah kandidat yang valid";
                }
                if (n > 9999) return "Jumlah kandidat maksimal 9999";
                return true;
              },
            })}
          />
          <FieldError message={errors.candidatesNeeded?.message} />
        </div>

        <div>
          <FieldLabel required>Aktif hingga</FieldLabel>
          <Input
            type="date"
            min={mode === "create" ? todayDateString() : undefined}
            {...register("applyBefore", {
              required: "Tanggal aktif hingga wajib diisi",
              validate: (v) => isApplyBeforeValid(v, mode),
            })}
          />
          <FieldError message={errors.applyBefore?.message} />
        </div>

        <div>
          <FieldLabel required>Lokasi</FieldLabel>
          <Controller
            name="location"
            control={control}
            rules={{
              required: "Lokasi wajib diisi",
              validate: (v) => v.trim().length > 0 || "Lokasi wajib diisi",
            }}
            render={({ field }) => (
              <Combobox
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                options={cities}
                placeholder="Ketik atau pilih kota/kabupaten"
                aria-label="Lokasi"
                maxSuggestions={15}
                disabled={Boolean(isRemote)}
              />
            )}
          />
          <label className="mt-3 flex items-center gap-2 text-sm text-foreground">
            <input
              type="checkbox"
              {...register("isRemote", {
                onChange: (e) => {
                  if (e.target.checked) {
                    setValue("location", "Remote", { shouldValidate: true });
                  } else {
                    setValue("location", "", {
                      shouldValidate: false,
                      shouldDirty: true,
                    });
                    clearErrors("location");
                  }
                },
              })}
            />
            Bisa remote
          </label>
          <FieldError message={errors.location?.message} />
        </div>

        <div>
          <FieldLabel required>Deskripsi</FieldLabel>
          <Controller
            name="descriptionHtml"
            control={control}
            rules={{
              required: "Deskripsi wajib diisi",
              validate: (v) =>
                htmlToPlainText(v).length > 0 || "Deskripsi wajib diisi",
            }}
            render={({ field }) => (
              <RichTextEditor value={field.value} onChange={field.onChange} />
            )}
          />
          <p className="mt-1.5 text-xs text-muted">
            Anda bisa mengubah templat yang telah disediakan di atas.
          </p>
          <FieldError message={errors.descriptionHtml?.message} />
        </div>

        <div>
          <FieldLabel required>Rentang gaji per bulan</FieldLabel>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted">
                Rp
              </span>
              <Controller
                name="salaryMin"
                control={control}
                rules={{
                  required: "Gaji minimum wajib diisi",
                  validate: (v) => {
                    const n = parseSalaryInput(v);
                    if (n == null) return "Gaji minimum wajib diisi";
                    if (n < 0) return "Gaji tidak boleh negatif";
                    return true;
                  },
                }}
                render={({ field }) => (
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="Minimum"
                    className="pl-10"
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(formatSalaryInput(e.target.value))
                    }
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                )}
              />
            </div>
            <span className="text-muted">-</span>
            <div className="relative flex-1">
              <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-muted">
                Rp
              </span>
              <Controller
                name="salaryMax"
                control={control}
                rules={{
                  validate: (v) => {
                    const max = parseSalaryInput(v);
                    if (max == null) return true;
                    if (max < 0) return "Gaji tidak boleh negatif";
                    const min = parseSalaryInput(getValues("salaryMin"));
                    if (min != null && max < min) {
                      return "Gaji maksimum harus ≥ minimum";
                    }
                    return true;
                  },
                }}
                render={({ field }) => (
                  <Input
                    type="text"
                    inputMode="numeric"
                    placeholder="Maksimum (opsional)"
                    className="pl-10"
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(formatSalaryInput(e.target.value))
                    }
                    onBlur={field.onBlur}
                    name={field.name}
                    ref={field.ref}
                  />
                )}
              />
            </div>
          </div>
          <FieldError
            message={errors.salaryMin?.message ?? errors.salaryMax?.message}
          />
          <p className="mt-1.5 text-xs text-muted">
            Anda tidak perlu mengisi kolom &apos;Maksimum&apos; jika yang
            dimasukkan adalah gaji pokok.
          </p>

          <div className="mt-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={showSalary}
                onClick={() => setValue("showSalary", !showSalary)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  showSalary ? "bg-accent-blue" : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white transition ${
                    showSalary ? "translate-x-5" : ""
                  }`}
                />
              </button>
              <span className="text-sm font-medium text-foreground">
                Tampilkan gaji
              </span>
            </div>
            <p className="mt-1.5 text-xs text-muted">
              Gaji akan ditampilkan di lowongan pekerjaan dan dapat dilihat oleh
              kandidat.
            </p>
          </div>
        </div>

        <div>
          <FieldLabel required>Minimum pengalaman bekerja</FieldLabel>
          <div className="space-y-2">
            {experienceOptions.map((item) => (
              <label
                key={item.value}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <input
                  type="radio"
                  value={item.value}
                  {...register("experience", {
                    required: "Pilih minimum pengalaman bekerja",
                  })}
                />
                {item.label}
              </label>
            ))}
          </div>
          <FieldError message={errors.experience?.message} />
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Button type="submit" disabled={isSubmitting} className="h-11 px-5">
            {isSubmitting
              ? "Menyimpan..."
              : mode === "edit"
                ? "Simpan perubahan"
                : "Buat lowongan"}
          </Button>
          <Link href="/dashboard">
            <Button type="button" variant="outline" className="h-11 px-5">
              Batal
            </Button>
          </Link>
        </div>
      </form>
    </section>
  );
}
