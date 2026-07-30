import Image from "next/image";

type Props = {
  label?: string | null;
  title: React.ReactNode;
  description?: React.ReactNode;
};

export function VacancyHero({
  label = "Dicoding Jobs",
  title,
  description,
}: Props) {
  return (
    <section className="bg-hero text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-6 px-4 py-14 md:px-6 md:py-16">
        <div className="max-w-3xl">
          {label ? (
            <p className="text-sm font-medium text-accent-blue">{label}</p>
          ) : null}

          <div className={label ? "mt-3" : undefined}>
            <h1 className="text-3xl font-bold leading-snug md:text-4xl md:leading-snug">
              {title}
            </h1>
          </div>

          {description ? (
            <div className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">
              {description}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function HeroPill() {
  return (
    <span className="relative ml-2 inline-block h-10 w-36 shrink-0 align-middle overflow-hidden rounded-full border-2 border-white/20 sm:h-12 sm:w-44 md:h-14 md:w-52">
      <Image
        src="/hero-pill.jpg"
        alt=""
        fill
        className="object-cover object-[center_30%]"
        sizes="208px"
        priority
        unoptimized
      />
    </span>
  );
}
