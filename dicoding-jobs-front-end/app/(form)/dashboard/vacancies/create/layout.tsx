import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buat lowongan",
};

export default function CreateVacancyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
