import { Building2, MapPin, Users, Banknote, Wifi } from "lucide-react";
import type { Vacancy } from "@/types/vacancy";
import { Badge } from "@/components/ui/Badge";
import { formatSalary } from "@/lib/utils/formatSalary";
import { experienceLabel, jobTypeLabel } from "@/lib/utils/labels";
import { sanitizeHtml } from "@/lib/utils/sanitizeHtml";

export function VacancyDetail({ vacancy }: { vacancy: Vacancy }) {
  const salary = vacancy.showSalary
    ? formatSalary(vacancy.salaryMin, vacancy.salaryMax)
    : null;
  const locationIsRemote = vacancy.location.trim().toLowerCase() === "remote";
  const showRemoteTag = vacancy.isRemote && !locationIsRemote;

  return (
    <article className="py-10 md:py-12">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-navy sm:h-18 sm:w-18">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={vacancy.companyLogoUrl || "/logo-company.png"}
              alt={vacancy.companyName}
              width={64}
              height={16}
              className="h-auto w-auto rounded-md"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              {vacancy.title}
            </h1>
            <p className="mt-1 text-sm text-muted">
              Sektor Bisnis: {vacancy.businessSector}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5 font-medium text-accent-blue underline-offset-2 hover:underline">
            <Building2 size={15} />
            {vacancy.companyName}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 ${
              locationIsRemote ? "text-accent-blue" : ""
            }`}
          >
            {locationIsRemote ? <Wifi size={15} /> : <MapPin size={15} />}
            {vacancy.location}
          </span>
          {showRemoteTag && (
            <span className="inline-flex items-center gap-1.5 text-accent-blue">
              <Wifi size={15} />
              Remote
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Users size={15} />
            {vacancy.companySize}
          </span>
          {salary && (
            <span className="inline-flex items-center gap-1.5">
              <Banknote size={15} />
              {salary}
            </span>
          )}
        </div>
      </div>

      <hr className="mt-5 border-border" />

      <div className="mx-auto mt-5 max-w-3xl px-4 md:px-6">
        <div className="flex flex-wrap gap-2">
          <Badge>{jobTypeLabel[vacancy.jobType] ?? vacancy.jobType}</Badge>
          {(locationIsRemote || showRemoteTag) && <Badge>Remote</Badge>}
        </div>

        <div
          className="prose-vacancy mt-8"
          dangerouslySetInnerHTML={{
            __html: sanitizeHtml(vacancy.description),
          }}
        />

        <section className="mt-10">
          <h2 className="text-lg font-bold text-foreground">
            Informasi Tambahan
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-foreground">
                Pengalaman bekerja
              </p>
              <p className="mt-1 text-sm text-muted">
                {experienceLabel[vacancy.experienceLevel]}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Kandidat yang dibutuhkan
              </p>
              <p className="mt-1 text-sm text-muted">
                {vacancy.candidatesNeeded} kandidat
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Lokasi kerja
              </p>
              <p className="mt-1 text-sm text-muted">
                {locationIsRemote
                  ? "Remote"
                  : showRemoteTag
                    ? `${vacancy.location} (Remote tersedia)`
                    : vacancy.location}
              </p>
            </div>
            {salary && (
              <div>
                <p className="text-sm font-semibold text-foreground">Gaji</p>
                <p className="mt-1 text-sm text-muted">{salary}</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </article>
  );
}
