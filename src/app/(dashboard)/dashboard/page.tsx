"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SkeletonCard, SkeletonTableRow } from "@/components/ui/Skeleton";
import { StatCounter } from "@/components/ui/StatCounter";
import { motion, useInView } from "framer-motion";
import { useState, useRef, useEffect } from "react";

/* ─── Types ───────────────────────────────────────────────────── */
interface Stat {
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  valueLabel: string;
  change: string;
  isPositive: boolean;
  icon: string;
  iconColor: string;
  iconBg: string;
}

/* ─── Data ────────────────────────────────────────────────────── */
const stats: Stat[] = [
  {
    title: "Total Rent Collected",
    value: 4850000,
    prefix: "₦",
    suffix: "",
    valueLabel: "₦4,850,000",
    change: "+14.2% vs last month",
    isPositive: true,
    icon: "payments",
    iconColor: "text-secondary",
    iconBg: "bg-secondary-container/20",
  },
  {
    title: "Occupancy Rate",
    value: 95.8,
    suffix: "%",
    valueLabel: "95.8%",
    change: "23 of 24 units occupied",
    isPositive: true,
    icon: "home_work",
    iconColor: "text-primary",
    iconBg: "bg-primary-fixed/30",
  },
  {
    title: "Pending Collections",
    value: 420000,
    prefix: "₦",
    suffix: "",
    valueLabel: "₦420,000",
    change: "3 invoices overdue",
    isPositive: false,
    icon: "pending_actions",
    iconColor: "text-error",
    iconBg: "bg-error-container/20",
  },
  {
    title: "Open Repairs",
    value: 2,
    valueLabel: "2 Tickets",
    change: "1 assigned to plumber",
    isPositive: true,
    icon: "handyman",
    iconColor: "text-on-tertiary-container",
    iconBg: "bg-tertiary-fixed/30",
  },
];

const recentTransactions = [
  {
    id: "TX-9021",
    tenant: "Chinedu Okafor",
    initials: "CO",
    unit: "Greenwood Villa - Apt 3B",
    amount: "₦250,000",
    method: "Wema Bank Transfer",
    status: "Verified" as const,
    date: "Today, 10:14 AM",
  },
  {
    id: "TX-9020",
    tenant: "Muthoni Mwangi",
    initials: "MW",
    unit: "Shomolu Heights - Unit A1",
    amount: "₦180,000",
    method: "M-Pesa STK Push",
    status: "Verified" as const,
    date: "Yesterday, 4:32 PM",
  },
  {
    id: "TX-9019",
    tenant: "Amara Nwosu",
    initials: "AN",
    unit: "Greenwood Villa - Apt 5A",
    amount: "₦250,000",
    method: "Bank Transfer (Manual)",
    status: "Pending Match" as const,
    date: "May 23, 2:15 PM",
  },
  {
    id: "TX-9018",
    tenant: "Babajide Cole",
    initials: "BC",
    unit: "Shomolu Heights - Unit B4",
    amount: "₦150,000",
    method: "USSD (*384*404#)",
    status: "Verified" as const,
    date: "May 22, 11:05 AM",
  },
];

const maintenanceRequests = [
  {
    id: "MNT-102",
    title: "Leaking Sink in Kitchen",
    property: "Greenwood Villa - Apt 3B",
    priority: "High",
    status: "In Progress",
    date: "May 24",
  },
  {
    id: "MNT-101",
    title: "AC Unit Not Cooling",
    property: "Shomolu Heights - Unit B4",
    priority: "Medium",
    status: "Logged",
    date: "May 22",
  },
];

const chartData = [
  { label: "Dec", value: 45 },
  { label: "Jan", value: 60 },
  { label: "Feb", value: 55 },
  { label: "Mar", value: 80 },
  { label: "Apr", value: 75 },
  { label: "May", value: 95, active: true },
];

/* ─── Sub-components ──────────────────────────────────────────── */
function GreetingBanner() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const emoji = hour < 12 ? "☀️" : hour < 17 ? "👋" : "🌙";

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-primary to-primary-container rounded-2xl p-5 flex items-center justify-between text-on-primary relative overflow-hidden"
    >
      <div className="absolute right-0 top-0 bottom-0 w-48 flex items-center justify-end pr-6 pointer-events-none">
        <div className="w-32 h-32 rounded-full bg-white/5 flex items-center justify-center">
          <span className="material-symbols-outlined text-6xl text-white/10" style={{ fontVariationSettings: "'FILL' 1" }}>domain</span>
        </div>
      </div>
      <div className="relative z-10">
        <p className="text-white/70 text-sm font-medium">{greeting}, {emoji}</p>
        <h2 className="text-xl md:text-2xl font-bold text-white mt-0.5">John Doe</h2>
        <p className="text-white/60 text-xs mt-1.5">Last login: Today at 08:30 AM · Lagos, Nigeria</p>
      </div>
      <div className="relative z-10 hidden sm:flex items-center gap-2 px-4 py-2 bg-white/10 rounded-xl border border-white/15 text-sm font-medium text-white/80">
        <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse-dot" />
        All systems live
      </div>
    </motion.div>
  );
}

function OccupancyRing({ percent }: { percent: number }) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex flex-col items-center justify-center">
      <div className="relative w-28 h-28">
        <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="#e1e3e4" strokeWidth="8" />
          <motion.circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke="#006c49"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-primary">{percent}%</span>
          <span className="text-[10px] text-on-surface-variant font-medium">Occupied</span>
        </div>
      </div>
    </div>
  );
}

function AnimatedChart() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex items-end justify-between gap-2 sm:gap-4 h-48 px-2 relative">
      {/* Grid lines */}
      <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="border-t border-dashed border-outline-variant/15 w-full" />
        ))}
      </div>

      {chartData.map((bar, i) => (
        <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 group z-10">
          <div className="relative w-full flex justify-center">
            {/* Tooltip */}
            <div className="absolute bottom-full mb-2 bg-primary text-white text-[10px] px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity font-bold shadow-lg whitespace-nowrap">
              ₦{(bar.value * 50000).toLocaleString()}
            </div>
            {/* Bar */}
            <motion.div
              className={`w-8 sm:w-12 rounded-t-xl cursor-pointer transition-colors ${
                bar.active
                  ? "bg-secondary shadow-lg shadow-secondary/25"
                  : "bg-primary-fixed/60 hover:bg-secondary/60"
              }`}
              initial={{ height: 0 }}
              animate={isInView ? { height: `${bar.value}%` } : {}}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ alignSelf: "flex-end" }}
            />
          </div>
          <span className={`text-[9px] sm:text-[10px] font-bold ${bar.active ? "text-secondary" : "text-on-surface-variant"}`}>
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─── Main Page ────────────────────────────────────────────────── */
export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("This Month");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex flex-col gap-6">

      {/* Welcome Banner */}
      <GreetingBanner />

      {/* Period Selector + Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins">Portfolio Overview</h1>
          <p className="text-sm text-on-surface-variant mt-0.5">Real-time performance across your properties.</p>
        </div>
        <div className="flex gap-1 bg-white p-1 rounded-xl border border-outline-variant/20 shadow-sm">
          {["This Month", "Last Quarter", "Year to Date"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-premium ${
                selectedPeriod === period
                  ? "bg-primary text-white shadow-sm"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* ── Stats Grid ─────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : stats.map((stat, i) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card hoverEffect animate className="flex flex-col gap-4 group">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-semibold text-on-surface-variant leading-tight pr-2">{stat.title}</span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg} group-hover:scale-110 transition-transform`}>
                      <span className={`material-symbols-outlined text-xl ${stat.iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                        {stat.icon}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-primary font-poppins">
                      {stat.title === "Occupancy Rate" ? (
                        <><StatCounter end={stat.value} suffix="%" duration={1500} /></>
                      ) : stat.title === "Open Repairs" ? (
                        "2 Tickets"
                      ) : (
                        stat.valueLabel
                      )}
                    </p>
                    <p className={`text-xs mt-1.5 flex items-center gap-1 font-semibold ${
                      stat.isPositive ? "text-secondary" : "text-error"
                    }`}>
                      <span className="material-symbols-outlined text-sm">
                        {stat.isPositive ? "trending_up" : "trending_down"}
                      </span>
                      {stat.change}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
      </div>

      {/* ── Chart Row ──────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Collections Chart */}
        <Card className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <h3 className="font-semibold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
              Rent Collection Trends
            </h3>
            <Badge variant="verified" pulseDot>Active Matching</Badge>
          </div>
          <AnimatedChart />
        </Card>

        {/* Occupancy + Quick Actions */}
        <div className="flex flex-col gap-6">
          {/* Occupancy Ring */}
          <Card className="flex flex-col items-center gap-4">
            <h3 className="font-semibold text-primary text-sm w-full">Property Occupancy</h3>
            <OccupancyRing percent={95.8} />
            <div className="grid grid-cols-2 gap-3 w-full text-center">
              <div className="bg-surface-container-low rounded-xl p-2">
                <p className="text-lg font-bold text-primary">23</p>
                <p className="text-[10px] text-on-surface-variant font-medium">Occupied</p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-2">
                <p className="text-lg font-bold text-error">1</p>
                <p className="text-[10px] text-on-surface-variant font-medium">Vacant</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* ── Quick Actions Row ──────────────────────────── */}
      <Card>
        <h3 className="font-semibold text-primary flex items-center gap-2 border-b border-outline-variant/15 pb-4 mb-5">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          Quick Actions
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: "add_box", label: "Add Tenant", desc: "Onboard a new tenant", variant: "primary" as const },
            { icon: "send_to_mobile", label: "WhatsApp Blast", desc: "Send rent reminders", variant: "secondary" as const },
            { icon: "receipt_long", label: "Issue Receipt", desc: "Manual reconciliation", variant: "ghost" as const },
            { icon: "gavel", label: "Legal Notice", desc: "Generate court notice", variant: "ghost" as const },
          ].map((action) => (
            <motion.button
              key={action.label}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`flex flex-col items-start gap-2 p-4 rounded-2xl border text-left transition-premium group ${
                action.variant === "primary"
                  ? "bg-primary text-on-primary border-primary hover:bg-primary/90"
                  : action.variant === "secondary"
                  ? "bg-secondary/8 border-secondary/20 text-secondary hover:bg-secondary/12"
                  : "border-outline-variant/30 hover:bg-surface-container hover:border-outline-variant/50"
              }`}
            >
              <span
                className={`material-symbols-outlined text-2xl ${
                  action.variant === "primary" ? "text-secondary-fixed" :
                  action.variant === "secondary" ? "text-secondary" : "text-on-surface-variant group-hover:text-primary"
                }`}
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                {action.icon}
              </span>
              <div>
                <p className={`font-semibold text-sm ${action.variant === "primary" ? "text-white" : action.variant === "secondary" ? "text-secondary" : "text-primary"}`}>
                  {action.label}
                </p>
                <p className={`text-[10px] ${action.variant === "primary" ? "text-white/60" : "text-on-surface-variant"}`}>
                  {action.desc}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </Card>

      {/* ── Transactions + Maintenance ─────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Transactions Table */}
        <Card className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <h3 className="font-semibold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
              Recent Transactions
            </h3>
            <span className="text-xs font-semibold text-secondary hover:underline cursor-pointer">View All →</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/20">
                  <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Tenant</th>
                  <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide hidden sm:table-cell">Method</th>
                  <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Amount</th>
                  <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/8">
                {isLoading
                  ? Array.from({ length: 4 }).map((_, i) => <SkeletonTableRow key={i} />)
                  : recentTransactions.map((tx, i) => (
                      <motion.tr
                        key={tx.id}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.07 }}
                        className="hover:bg-surface-container-low/50 transition-colors group"
                      >
                        <td className="py-3.5">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary/40 to-primary/60 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                              {tx.initials}
                            </div>
                            <div>
                              <p className="font-semibold text-primary text-sm">{tx.tenant}</p>
                              <p className="text-[10px] text-on-surface-variant">{tx.unit}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 hidden sm:table-cell">
                          <p className="text-xs font-medium text-primary">{tx.method}</p>
                          <p className="text-[10px] text-on-surface-variant">{tx.date}</p>
                        </td>
                        <td className="py-3.5 font-bold text-primary text-sm">{tx.amount}</td>
                        <td className="py-3.5">
                          <Badge
                            variant={tx.status === "Verified" ? "verified" : "pending"}
                            pulseDot={tx.status === "Verified"}
                          >
                            {tx.status}
                          </Badge>
                        </td>
                      </motion.tr>
                    ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Maintenance Requests */}
        <Card className="flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <h3 className="font-semibold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>handyman</span>
              Maintenance
            </h3>
            <span className="text-xs font-semibold text-secondary hover:underline cursor-pointer">View Tickets →</span>
          </div>

          <div className="flex flex-col gap-3">
            {maintenanceRequests.map((req, i) => (
              <motion.div
                key={req.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`p-4 border rounded-2xl flex flex-col gap-2.5 hover:shadow-sm transition-premium cursor-pointer relative overflow-hidden ${
                  req.priority === "High" ? "border-error/20" : "border-outline-variant/20"
                }`}
              >
                {/* Priority accent bar */}
                <div className={`absolute left-0 top-0 bottom-0 w-0.5 rounded-full ${req.priority === "High" ? "bg-error" : "bg-on-tertiary-container"}`} />

                <div className="flex justify-between items-start pl-2">
                  <div>
                    <h4 className="font-semibold text-primary text-sm">{req.title}</h4>
                    <p className="text-[10px] text-on-surface-variant">{req.property}</p>
                  </div>
                  <Badge variant={req.priority === "High" ? "error" : "warning"}>
                    {req.priority}
                  </Badge>
                </div>
                <div className="flex justify-between items-center text-[10px] text-on-surface-variant pl-2">
                  <span className="flex items-center gap-1 font-semibold">
                    <span className={`w-1.5 h-1.5 rounded-full ${req.status === "In Progress" ? "bg-secondary" : "bg-on-surface-variant"}`} />
                    {req.status}
                  </span>
                  <span>Logged: {req.date}</span>
                </div>
              </motion.div>
            ))}

            {/* Empty state hint */}
            <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-outline-variant/40 rounded-2xl text-xs text-on-surface-variant hover:bg-surface-container hover:text-primary transition-premium">
              <span className="material-symbols-outlined text-sm">add</span>
              Log New Request
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
