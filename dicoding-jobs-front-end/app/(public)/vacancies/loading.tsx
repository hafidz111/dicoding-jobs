import { JobCardSkeletonList } from "@/components/ui/Skeleton";

export default function VacanciesLoading() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <JobCardSkeletonList />
    </section>
  );
}
