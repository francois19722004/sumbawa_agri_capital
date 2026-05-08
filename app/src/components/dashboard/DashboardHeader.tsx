import { useLocation } from "react-router-dom";
import { Search, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

const titles: Record<string, { eyebrow: string; title: string; subtitle?: string }> = {
  "/dashboard": {
    eyebrow: "Overview",
    title: "Welcome back",
    subtitle: "A snapshot of your farmland portfolio.",
  },
  "/dashboard/performance": {
    eyebrow: "Overview",
    title: "Performance",
    subtitle: "Returns, NAV, and benchmarks against your hurdle.",
  },
  "/dashboard/holdings": {
    eyebrow: "Portfolio",
    title: "Holdings",
    subtitle: "Your units, average cost, and current allocation.",
  },
  "/dashboard/distributions": {
    eyebrow: "Portfolio",
    title: "Distributions",
    subtitle: "Cash returned to you, harvest by harvest.",
  },
  "/dashboard/transactions": {
    eyebrow: "Portfolio",
    title: "Transactions",
    subtitle: "Subscriptions, redemptions and fee accruals.",
  },
  "/dashboard/operations": {
    eyebrow: "Operations",
    title: "Operations",
    subtitle: "Inside the platform, where the yield comes from.",
  },
  "/dashboard/operations/land": {
    eyebrow: "Operations",
    title: "Land",
    subtitle: "Owned and rented hectares under management.",
  },
  "/dashboard/operations/crops": {
    eyebrow: "Operations",
    title: "Crops",
    subtitle: "Rice, corn, kacang hijau across the calendar.",
  },
  "/dashboard/operations/silo": {
    eyebrow: "Operations",
    title: "Silo",
    subtitle: "Storage inventory and price spread capture.",
  },
  "/dashboard/harvests": {
    eyebrow: "Operations",
    title: "Harvests",
    subtitle: "Cycle-by-cycle yield and revenue per hectare.",
  },
  "/dashboard/storage": {
    eyebrow: "Operations",
    title: "Storage",
    subtitle: "Silo throughput and timing of releases.",
  },
  "/dashboard/deck": {
    eyebrow: "Documents",
    title: "Investor deck",
    subtitle: "The current pitch, downloadable as PDF.",
  },
  "/dashboard/reports": {
    eyebrow: "Documents",
    title: "Reports",
    subtitle: "Quarterly and annual reporting documents.",
  },
  "/dashboard/statements": {
    eyebrow: "Documents",
    title: "Statements",
    subtitle: "Capital account statements and tax forms.",
  },
  "/dashboard/notifications": {
    eyebrow: "Account",
    title: "Notifications",
    subtitle: "Alerts when something needs your attention.",
  },
  "/dashboard/settings": {
    eyebrow: "Account",
    title: "Settings",
    subtitle: "Profile, preferences, and security.",
  },
  "/dashboard/support": {
    eyebrow: "Account",
    title: "Support",
    subtitle: "Talk to a real human on the team.",
  },
};

export function DashboardHeader() {
  const { pathname } = useLocation();
  const meta =
    titles[pathname] ??
    titles[Object.keys(titles).find((k) => pathname.startsWith(k)) ?? "/dashboard"] ??
    titles["/dashboard"];

  return (
    <header className="sticky top-0 z-30 flex flex-col gap-0 border-b border-volcanic-900/10 bg-cream-50/85 backdrop-blur-md">
      <div className="flex h-14 items-center gap-3 px-4 md:px-8">
        <SidebarTrigger />
        <Separator orientation="vertical" className="h-6" />
        <div className="flex flex-1 items-center gap-2">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-volcanic-900/45">
            S/AC
          </span>
          <span className="text-volcanic-900/30">/</span>
          <span className="text-[0.7rem] uppercase tracking-[0.16em] text-volcanic-900/65">
            {meta.eyebrow}
          </span>
          <span className="text-volcanic-900/30">/</span>
          <span className="text-[0.7rem] uppercase tracking-[0.16em] text-volcanic-900">
            {meta.title}
          </span>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <div className="relative">
            <Search
              size={14}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-volcanic-900/40"
            />
            <Input
              placeholder="Search..."
              className="h-8 w-56 border-transparent bg-volcanic-900/5 pl-9 text-xs"
            />
          </div>
          <button
            type="button"
            aria-label="Notifications"
            className="relative inline-flex h-8 w-8 items-center justify-center rounded-full text-volcanic-900/65 hover:bg-volcanic-900/5 hover:text-volcanic-900"
          >
            <Bell size={15} />
            <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full bg-ochre-500" />
          </button>
        </div>
      </div>

      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="px-4 pb-6 pt-3 md:px-8 md:pb-8 md:pt-5"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.22em] text-ochre-700">
          [ {meta.eyebrow} ]
        </span>
        <h1 className="mt-2 font-display text-3xl font-black tracking-tight text-volcanic-900 md:text-4xl">
          {meta.title}
          <span className="font-serif-italic text-ochre-500">.</span>
        </h1>
        {meta.subtitle && (
          <p className="mt-2 max-w-2xl text-sm text-volcanic-900/65">
            {meta.subtitle}
          </p>
        )}
      </motion.div>
    </header>
  );
}
