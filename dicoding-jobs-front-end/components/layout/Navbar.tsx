"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/vacancies", label: "Lowongan Kerja" },
  { href: "/dashboard", label: "Dashboard" },
];

function isActive(pathname: string, href: string, isFormPage: boolean) {
  if (isFormPage) return false;
  if (href === "/dashboard") return pathname.startsWith("/dashboard");
  return pathname.startsWith("/vacancies");
}

export function Navbar() {
  const pathname = usePathname();
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const open = menuPath === pathname;
  const isFormPage =
    pathname.includes("/vacancies/create") ||
    (pathname.includes("/vacancies/") && pathname.endsWith("/edit"));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuPath(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E8E8] bg-white">
      <div className="flex h-16 w-full items-center justify-between gap-4 px-4 md:justify-start md:gap-8 md:px-10">
        <Link
          href="/vacancies"
          className="flex shrink-0 items-center gap-2"
          onClick={() => setMenuPath(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-jobs.svg"
            alt="Dicoding Jobs"
            width={28}
            height={28}
          />
          <span className="text-[17px] font-bold text-[#1B2A4A]">Jobs</span>
        </Link>

        <nav className="hidden h-full items-center gap-8 md:flex">
          {links.map((link) => {
            const active = isActive(pathname, link.href, isFormPage);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative flex h-full items-center text-sm ${
                  active
                    ? "font-semibold text-[#1B2A4A]"
                    : "font-medium text-[#555] hover:text-[#1B2A4A]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-1/2 h-0.75 w-10 -translate-x-1/2 rounded-sm bg-[#1B2A4A]" />
                )}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md text-[#1B2A4A] hover:bg-gray-50 md:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          onClick={() => setMenuPath(open ? null : pathname)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E8E8E8] bg-white md:hidden">
          <nav className="flex flex-col px-2 py-2">
            {links.map((link) => {
              const active = isActive(pathname, link.href, isFormPage);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuPath(null)}
                  className={`rounded-md px-3 py-3 text-sm ${
                    active
                      ? "bg-[#F0F0F0] font-semibold text-[#1B2A4A]"
                      : "font-medium text-[#555] hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
