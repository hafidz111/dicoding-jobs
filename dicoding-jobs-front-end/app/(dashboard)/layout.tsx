import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-full flex-col bg-white">
      <Navbar />
      <div className="flex flex-1 justify-center px-4 md:px-6">
        <div className="flex min-h-[calc(100vh-4rem)] w-full max-w-6xl md:flex-row">
          <Sidebar />
          <main className="min-w-0 flex-1 bg-white px-0 pt-5 pb-8 sm:px-6 md:px-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
