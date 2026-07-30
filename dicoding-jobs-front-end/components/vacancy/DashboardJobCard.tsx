import Link from "next/link";
import { Clock3, Pencil, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils/formatDate";
import type { Vacancy } from "@/types/vacancy";

export function DashboardJobCard({
  vacancy,
  onRequestDelete,
}: {
  vacancy: Vacancy;
  onRequestDelete: (vacancy: Vacancy) => void;
}) {
  return (
    <article className="rounded-lg border border-[#E5E5E5] bg-white px-3 py-4 sm:px-5 sm:py-5">
      <div className="flex gap-3 sm:gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-jobs.svg"
          alt=""
          width={60}
          height={60}
          className="h-12 w-12 shrink-0 rounded sm:h-16 sm:w-16"
        />

        <div className="min-w-0 flex-1">
          <h3 className="text-base font-bold text-[#1A1A1A] md:text-lg">
            {vacancy.title}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[#8A8A8A]">
            <span className="inline-flex items-center gap-1.5">
              <Upload size={14} strokeWidth={1.75} />
              Dibuat: {formatDate(vacancy.createdAt)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={14} strokeWidth={1.75} />
              Aktif hingga: {formatDate(vacancy.applyBefore)}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={`/dashboard/vacancies/${vacancy.id}/edit`}>
              <Button
                variant="outline"
                type="button"
                className="h-8 rounded border-[#D0D0D0] px-3 text-xs font-medium text-[#333]"
              >
                <Pencil size={13} />
                Edit
              </Button>
            </Link>
            <Button
              variant="danger"
              type="button"
              className="h-8 rounded px-3 text-xs font-medium"
              onClick={() => onRequestDelete(vacancy)}
            >
              <Trash2 size={13} />
              Hapus
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
