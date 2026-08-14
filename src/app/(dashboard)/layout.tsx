import { Sidebar } from "@/components/layout/sidebar";

/**
 * Shell shared by every route in this group: fixed sidebar + a scrollable
 * content column. Route groups like `(dashboard)` don't affect the URL, so
 * this wraps everything at "/" and below without a "/dashboard" prefix.
 *
 * Per-page chrome (header title, page-enter transition) lives in each
 * page.tsx instead — see src/components/layout/dashboard-header.tsx and
 * src/components/dashboard/page-transition.tsx — since layouts persist
 * across navigations and can't carry per-route props here.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col bg-[#F0F2F5]">
        {children}
      </div>
    </div>
  );
}
