import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowDownRight,
  Sprout,
  Wheat,
  Warehouse,
  TrendingUp,
  Calendar,
  FileText,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { ParallaxImage } from "@/components/FarmImage";
import { farm } from "@/lib/farmImages";

const EASE = [0.22, 1, 0.36, 1] as const;

const stats = [
  {
    label: "Net asset value",
    value: "EUR 248,400",
    delta: "+3.8%",
    deltaPositive: true,
    note: "vs. last quarter",
  },
  {
    label: "Total committed",
    value: "EUR 240,000",
    delta: "1,200 units",
    deltaPositive: true,
    note: "average cost EUR 200",
  },
  {
    label: "Distributed YTD",
    value: "EUR 14,820",
    delta: "+6.2%",
    deltaPositive: true,
    note: "across 2 distribution windows",
  },
  {
    label: "Next distribution",
    value: "Aug 2026",
    delta: "~ EUR 7,400",
    deltaPositive: true,
    note: "estimated, post Q2 harvest",
  },
];

const operations = [
  {
    icon: Sprout,
    name: "Land under management",
    metric: "700 HA",
    sub: "500 owned, 200 rented",
    pct: 100,
  },
  {
    icon: Wheat,
    name: "Harvest cycle",
    metric: "Q2 in progress",
    sub: "rice, ~62% reaped",
    pct: 62,
  },
  {
    icon: Warehouse,
    name: "Silo inventory",
    metric: "1,840 tons",
    sub: "corn held for high season",
    pct: 78,
  },
];

const distributions = [
  { period: "Q4 2025", amount: "EUR 7,420", status: "Paid", date: "20 Dec 2025" },
  { period: "Q1 2026", amount: "EUR 7,400", status: "Paid", date: "12 Apr 2026" },
  { period: "Q2 2026", amount: "EUR 7,400", status: "Estimated", date: "Aug 2026" },
  { period: "Q3 2026", amount: "EUR 7,500", status: "Estimated", date: "Dec 2026" },
];

const documents = [
  { name: "Q1 2026 Letter to Investors", type: "PDF", size: "1.4 MB" },
  { name: "Capital Statement, Mar 2026", type: "PDF", size: "320 KB" },
  { name: "Land Inventory, NTB", type: "XLSX", size: "180 KB" },
];

export default function Overview() {
  const { user } = useAuth();
  const greeting = (user?.email ?? "investor").split("@")[0];

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      {/* Top hero card with parallax image */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative overflow-hidden border border-volcanic-900/12 bg-volcanic-900 text-cream-50"
      >
        <div className="absolute inset-0 opacity-40">
          <ParallaxImage
            src={farm(2)}
            alt=""
            className="absolute inset-0 h-full w-full"
            amount={50}
            scaleOnLoad={false}
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(110deg, rgba(15,26,11,0.85) 0%, rgba(15,26,11,0.55) 55%, rgba(15,26,11,0.2) 100%)",
          }}
        />
        <motion.div
          className="pointer-events-none absolute -right-40 top-0 h-[40vh] w-[40vh] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at center, rgba(200,138,43,0.35), rgba(15,26,11,0) 65%)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative grid gap-6 p-8 md:grid-cols-2 md:p-12">
          <div>
            <span className="text-[0.6rem] uppercase tracking-[0.22em] text-ochre-300">
              [ Welcome back ]
            </span>
            <h2 className="mt-3 font-display text-3xl font-black leading-tight tracking-tight md:text-4xl">
              Hello, <span className="font-serif-italic text-ochre-300">{greeting}</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-50/75">
              Your portfolio is up 3.8% this quarter. Q2 rice is mid-harvest, and the next
              distribution is scheduled for August.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/dashboard/distributions"
                className="inline-flex items-center gap-2 rounded-full bg-ochre-500 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.18em] text-volcanic-900 transition-colors hover:bg-cream-50"
              >
                View distributions <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/dashboard/operations"
                className="inline-flex items-center gap-2 rounded-full border border-cream-50/30 px-5 py-2.5 text-[0.7rem] uppercase tracking-[0.18em] text-cream-50 transition-colors hover:bg-cream-50/10"
              >
                Operations <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-start justify-end gap-4 md:items-end">
            <div className="text-[0.6rem] uppercase tracking-[0.22em] text-cream-50/60">
              Portfolio NAV
            </div>
            <div className="font-display text-5xl font-black tracking-tighter text-cream-50 md:text-6xl">
              EUR 248,400
            </div>
            <div className="flex items-center gap-1.5 text-xs text-ochre-300">
              <TrendingUp size={14} />
              +3.8% quarter, +18.2% since inception
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 * i + 0.1, ease: EASE }}
          >
            <Card className="h-full hover:border-volcanic-900/30 hover:shadow-md transition-all">
              <CardContent className="flex flex-col gap-3 p-6">
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-volcanic-900/50">
                  {s.label}
                </span>
                <span className="font-display text-3xl font-black leading-none tracking-tight text-volcanic-900">
                  {s.value}
                </span>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      s.deltaPositive ? "text-volcanic-700" : "text-terracotta-500"
                    }`}
                  >
                    {s.deltaPositive ? (
                      <ArrowUpRight size={12} />
                    ) : (
                      <ArrowDownRight size={12} />
                    )}
                    {s.delta}
                  </span>
                  <span className="text-[0.65rem] text-volcanic-900/50">{s.note}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Two columns: NAV chart + operations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className="lg:col-span-2"
        >
          <Card className="h-full">
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
                  [ NAV trend ]
                </span>
                <CardTitle className="mt-2">Net asset value, last 8 quarters</CardTitle>
              </div>
              <div className="hidden items-center gap-2 text-[0.65rem] uppercase tracking-[0.16em] text-volcanic-900/55 md:flex">
                <span className="h-2 w-2 rounded-full bg-volcanic-900" />
                Your NAV
                <span className="mx-2 h-px w-3 bg-volcanic-900/20" />
                <span className="h-2 w-2 rounded-full bg-ochre-500" />
                Hurdle 8%
              </div>
            </CardHeader>
            <CardContent>
              <NavChart />
              <div className="mt-4 flex items-baseline justify-between text-[0.65rem] uppercase tracking-[0.16em] text-volcanic-900/45">
                <span>Q3 24</span>
                <span>Q4 24</span>
                <span>Q1 25</span>
                <span>Q2 25</span>
                <span>Q3 25</span>
                <span>Q4 25</span>
                <span>Q1 26</span>
                <span>Q2 26</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
        >
          <Card className="h-full">
            <CardHeader>
              <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
                [ Live operations ]
              </span>
              <CardTitle className="mt-2">On the ground</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {operations.map((op) => (
                <div key={op.name} className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <op.icon size={14} className="text-ochre-700" />
                      <span className="text-sm font-medium text-volcanic-900">{op.name}</span>
                    </div>
                    <span className="font-display text-sm font-bold tracking-tight text-volcanic-900">
                      {op.metric}
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden bg-volcanic-900/10">
                    <motion.div
                      className="h-full bg-volcanic-900"
                      initial={{ width: 0 }}
                      animate={{ width: `${op.pct}%` }}
                      transition={{ duration: 1.1, delay: 0.7, ease: EASE }}
                    />
                  </div>
                  <span className="text-[0.65rem] uppercase tracking-[0.16em] text-volcanic-900/50">
                    {op.sub}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Distributions table + Documents */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
                  [ Distributions ]
                </span>
                <CardTitle className="mt-2">Recent and upcoming</CardTitle>
              </div>
              <Link
                to="/dashboard/distributions"
                className="text-[0.65rem] uppercase tracking-[0.18em] text-volcanic-900/65 hover:text-volcanic-900"
              >
                View all →
              </Link>
            </CardHeader>
            <CardContent className="p-0">
              <div className="border-t border-volcanic-900/10">
                <div className="grid grid-cols-12 gap-4 px-6 py-3 text-[0.6rem] uppercase tracking-[0.18em] text-volcanic-900/50">
                  <span className="col-span-3">Period</span>
                  <span className="col-span-3">Date</span>
                  <span className="col-span-3">Status</span>
                  <span className="col-span-3 text-right">Amount</span>
                </div>
                {distributions.map((d, i) => (
                  <motion.div
                    key={d.period}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.06, ease: EASE }}
                    className="grid grid-cols-12 items-center gap-4 border-t border-volcanic-900/10 px-6 py-4 text-sm transition-colors hover:bg-cream-100"
                  >
                    <span className="col-span-3 flex items-center gap-2 font-medium text-volcanic-900">
                      <Calendar size={13} className="text-volcanic-900/50" />
                      {d.period}
                    </span>
                    <span className="col-span-3 text-volcanic-900/65">{d.date}</span>
                    <span className="col-span-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.16em] ${
                          d.status === "Paid"
                            ? "bg-volcanic-900/5 text-volcanic-900/75"
                            : "bg-ochre-500/15 text-ochre-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            d.status === "Paid" ? "bg-volcanic-700" : "bg-ochre-500"
                          }`}
                        />
                        {d.status}
                      </span>
                    </span>
                    <span className="col-span-3 text-right font-display font-bold text-volcanic-900">
                      {d.amount}
                    </span>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
        >
          <Card className="h-full">
            <CardHeader className="flex-row items-center justify-between">
              <div>
                <span className="text-[0.6rem] uppercase tracking-[0.2em] text-ochre-700">
                  [ Documents ]
                </span>
                <CardTitle className="mt-2">Latest</CardTitle>
              </div>
              <Link
                to="/dashboard/reports"
                className="text-[0.65rem] uppercase tracking-[0.18em] text-volcanic-900/65 hover:text-volcanic-900"
              >
                All →
              </Link>
            </CardHeader>
            <CardContent className="space-y-2">
              {documents.map((d, i) => (
                <motion.button
                  key={d.name}
                  type="button"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + i * 0.06, ease: EASE }}
                  className="group flex w-full items-center gap-3 border border-volcanic-900/10 px-4 py-3 text-left transition-all hover:border-volcanic-900 hover:bg-volcanic-900 hover:text-cream-50"
                >
                  <FileText size={16} className="shrink-0 opacity-60" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{d.name}</div>
                    <div className="text-[0.65rem] uppercase tracking-[0.16em] opacity-60">
                      {d.type} · {d.size}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 opacity-50 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </motion.button>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Sparkline-style NAV chart, pure SVG.
 */
function NavChart() {
  const points = [100, 102.4, 104.1, 106.5, 109, 113.6, 117.2, 121.8];
  const hurdle = [100, 102, 104.04, 106.12, 108.24, 110.4, 112.61, 114.86];

  const w = 800;
  const h = 220;
  const padX = 24;
  const padY = 24;

  const allValues = [...points, ...hurdle];
  const min = Math.min(...allValues) - 2;
  const max = Math.max(...allValues) + 2;

  const x = (i: number) => padX + (i * (w - padX * 2)) / (points.length - 1);
  const y = (v: number) =>
    padY + ((max - v) / (max - min)) * (h - padY * 2);

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(p)}`)
    .join(" ");

  const areaPath = `${linePath} L ${x(points.length - 1)} ${h - padY} L ${x(0)} ${h - padY} Z`;

  const hurdlePath = hurdle
    .map((p, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(p)}`)
    .join(" ");

  return (
    <div className="relative h-[220px] w-full">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="nav-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#0F1A0B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0F1A0B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* horizontal grid */}
        {[0.25, 0.5, 0.75].map((p) => (
          <line
            key={p}
            x1={padX}
            x2={w - padX}
            y1={padY + p * (h - padY * 2)}
            y2={padY + p * (h - padY * 2)}
            stroke="rgba(15,26,11,0.06)"
            strokeWidth="1"
          />
        ))}

        <motion.path
          d={areaPath}
          fill="url(#nav-fill)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
        />

        <motion.path
          d={hurdlePath}
          stroke="#C88A2B"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d={linePath}
          stroke="#0F1A0B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        />

        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={x(i)}
            cy={y(p)}
            r={i === points.length - 1 ? 5 : 3}
            fill={i === points.length - 1 ? "#C88A2B" : "#0F1A0B"}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.6 + i * 0.05 }}
          />
        ))}
      </svg>
    </div>
  );
}
