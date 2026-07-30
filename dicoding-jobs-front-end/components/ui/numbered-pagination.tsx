import { type ComponentProps, type MouseEventHandler, forwardRef } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

const Pagination = ({ className, ...props }: ComponentProps<"nav">) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cx("mx-auto flex w-full justify-center", className)}
    {...props}
  />
);
Pagination.displayName = "Pagination";

const PaginationContent = forwardRef<HTMLUListElement, ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      className={cx("flex flex-row items-center gap-1", className)}
      {...props}
    />
  ),
);
PaginationContent.displayName = "PaginationContent";

const PaginationItem = forwardRef<HTMLLIElement, ComponentProps<"li">>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cx("", className)} {...props} />
  ),
);
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = {
  isActive?: boolean;
  disabled?: boolean;
} & ComponentProps<"button">;

const PaginationLink = ({
  className,
  isActive,
  disabled,
  ...props
}: PaginationLinkProps) => (
  <button
    type="button"
    aria-current={isActive ? "page" : undefined}
    disabled={disabled}
    className={cx(
      "inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2.5 text-sm font-medium transition",
      isActive
        ? "border-navy bg-navy text-white"
        : "border-transparent bg-transparent text-foreground hover:border-gray-300 hover:bg-gray-50",
      disabled && "pointer-events-none opacity-50",
      className,
    )}
    {...props}
  />
);
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({
  className,
  ...props
}: ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Halaman sebelumnya"
    className={cx("gap-1 px-2.5", className)}
    {...props}
  >
    <ChevronLeft size={16} aria-hidden />
    <span className="hidden sm:inline">Sebelumnya</span>
  </PaginationLink>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({
  className,
  ...props
}: ComponentProps<typeof PaginationLink>) => (
  <PaginationLink
    aria-label="Halaman berikutnya"
    className={cx("gap-1 px-2.5", className)}
    {...props}
  >
    <span className="hidden sm:inline">Berikutnya</span>
    <ChevronRight size={16} aria-hidden />
  </PaginationLink>
);
PaginationNext.displayName = "PaginationNext";

const PaginationEllipsis = ({
  className,
  ...props
}: ComponentProps<"span">) => (
  <span
    aria-hidden
    className={cx(
      "flex h-9 w-9 items-center justify-center text-muted",
      className,
    )}
    {...props}
  >
    <MoreHorizontal size={16} />
    <span className="sr-only">More pages</span>
  </span>
);
PaginationEllipsis.displayName = "PaginationEllipsis";

function pageItems(current: number, total: number): (number | "…")[] {
  if (total <= 5) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, "…", total - 1, total];
  }
  if (current >= total - 2) {
    return [1, 2, "…", total - 2, total - 1, total];
  }
  return [1, "…", current - 1, current, current + 1, "…", total];
}

type NumberedPaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
};

function NumberedPagination({
  page,
  totalPages,
  onChange,
  className,
}: NumberedPaginationProps) {
  if (totalPages <= 1) return null;

  const go =
    (next: number): MouseEventHandler<HTMLButtonElement> =>
    (e) => {
      e.preventDefault();
      onChange(next);
    };

  return (
    <Pagination className={cx("mt-6", className)}>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={go(page - 1)} />
        </PaginationItem>

        {pageItems(page, totalPages).map((item, index) =>
          item === "…" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={item}>
              <PaginationLink isActive={item === page} onClick={go(item)}>
                {item}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            disabled={page >= totalPages}
            onClick={go(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  NumberedPagination,
};
