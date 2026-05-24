import Link from "next/link";
import { ReactNode } from "react";

type DashboardLayoutProps = {
  children: ReactNode;
};

const navItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "GitHub", href: "/dashboard/github" },
  { name: "LeetCode", href: "/dashboard/leetcode" },
  { name: "Study Tracker", href: "/dashboard/study" },
  { name: "Daily Goals", href: "/dashboard/goals" },
];

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="mb-10">
          <h1 className="text-2xl font-bold tracking-tight">
            PlacementPrep
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Placement Preparation Dashboard
          </p>
        </div>

        <nav className="flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="px-4 py-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto bg-slate-800 rounded-2xl p-5 border border-slate-700">
          <p className="text-sm text-slate-400">Progress Tip</p>
          <p className="text-sm mt-3 leading-relaxed text-slate-200">
            Consistency beats intensity. Track small progress every day.
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="h-20 border-b border-slate-800 bg-slate-950 flex items-center justify-between px-8">
          <div>
            <h2 className="text-xl font-semibold">
              Placement Dashboard
            </h2>
            <p className="text-sm text-slate-400">
              Track your placement preparation journey
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
              <p className="text-sm text-slate-300">Guest Mode</p>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-8 bg-slate-950">{children}</main>
      </div>
    </div>
  );
}