"use client";

import Link from "next/link";
import { Briefcase } from "lucide-react";
import { usePathname } from "next/navigation";

export function Sidebar() {
  const pathname = usePathname();
  const active =
    pathname === "/dashboard" || pathname.startsWith("/dashboard/");

  return (
    <aside className="hidden w-63 shrink-0 border-r border-[#E8E8E8] bg-white pt-2 md:block">
      <div className="relative flex h-23 w-63 items-center overflow-hidden">
        <h2 className="relative z-10 pl-4 text-[32px] font-bold leading-none text-[#2D3E50]">
          Jobs
        </h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/sidebar-deco.svg"
          alt=""
          width={84}
          height={92}
          className="pointer-events-none absolute top-0 right-12 h-23 w-21"
          aria-hidden
        />
      </div>

      <div className="px-3 pt-1">
        <Link
          href="/dashboard"
          className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium transition ${
            active
              ? "bg-[#F0F0F0] text-[#1A1A1A]"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Briefcase size={16} strokeWidth={1.75} />
          Lowongan Saya
        </Link>
      </div>
    </aside>
  );
}
