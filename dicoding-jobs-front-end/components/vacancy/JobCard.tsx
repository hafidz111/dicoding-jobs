import Link from "next/link";
import { Building2, Briefcase, MapPin, Banknote, Wifi } from "lucide-react";
import type { Vacancy } from "@/types/vacancy";
import { formatDate } from "@/lib/utils/formatDate";
import { formatSalary } from "@/lib/utils/formatSalary";
import { experienceLabel, jobTypeLabel } from "@/lib/utils/labels";

export function JobCard({ vacancy }: { vacancy: Vacancy }) {
  const salary = vacancy.showSalary
    ? formatSalary(vacancy.salaryMin, vacancy.salaryMax)
    : null;
  const locationIsRemote = vacancy.location.trim().toLowerCase() === "remote";
  const showRemoteTag = vacancy.isRemote && !locationIsRemote;

  return (
    <Link
      href={`/vacancies/${vacancy.id}`}
      className="flex items-start gap-3 rounded-lg border border-[#E5E5E5] bg-white px-3 py-3 transition hover:border-gray-300 sm:gap-5 sm:px-5 sm:py-4"
    >
      <div className="flex size-fit shrink-0 items-center justify-center self-center p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={vacancy.companyLogoUrl || "/logo-company.png"}
          alt={vacancy.companyName}
          width={64}
          height={16}
          className="h-auto w-auto rounded-md"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-[#1A1A1A]">{vacancy.title}</h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#6B7280]">
            <span className="inline-flex items-center gap-1.5">
              <Building2 size={14} />
              {vacancy.companyName}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={14} />
              {jobTypeLabel[vacancy.jobType] ?? vacancy.jobType}
            </span>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#6B7280]">
            <span
              className={`inline-flex items-center gap-1.5 ${
                locationIsRemote ? "text-accent-blue" : ""
              }`}
            >
              {locationIsRemote ? <Wifi size={14} /> : <MapPin size={14} />}
              {vacancy.location}
            </span>
            {showRemoteTag && (
              <span className="inline-flex items-center gap-1.5 text-accent-blue">
                <Wifi size={14} />
                Remote
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={14} />
              {experienceLabel[vacancy.experienceLevel]}
            </span>
            {salary && (
              <span className="inline-flex items-center gap-1.5">
                <Banknote size={14} />
                {salary}
              </span>
            )}
          </div>
        </div>

        <div className="shrink-0 text-xs leading-relaxed text-[#9CA3AF] sm:pt-0.5 sm:text-right">
          <p>Dibuat pada {formatDate(vacancy.createdAt)}</p>
          <p className="mt-0.5">
            Lamar sebelum {formatDate(vacancy.applyBefore)}
          </p>
        </div>
      </div>
    </Link>
  );
}
