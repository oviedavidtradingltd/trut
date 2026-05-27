"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { useInView } from "framer-motion";

const monthlyData = [
  { month: "Nov", collected: 3800000, target: 4500000 },
  { month: "Dec", collected: 4200000, target: 4500000 },
  { month: "Jan", collected: 4100000, target: 4600000 },
  { month: "Feb", collected: 3900000, target: 4600000 },
  { month: "Mar", collected: 4600000, target: 4700000 },
  { month: "Apr", collected: 4400000, target: 4700000 },
  { month: "May", collected: 4850000, target: 4850000, current: true },
];

const topTenants = [
  { name: "Chinedu Okafor", amount: "₦250,000", property: "Greenwood Villa", onTime: 14, initials: "CO" },
  { name: "Zainab Bello", amount: "₦220,000", property: "Greenwood Villa", onTime: 19, initials: "ZB" },
  { name: "Amara Nwosu", amount: "₦250,000", property: "Greenwood Villa", onTime: 3, initials: "AN" },
  { name: "Babajide Cole", amount: "₦150,000", property: "Shomolu Heights", onTime: 22, initials: "BC" },
  { name: "Muthoni Mwangi", amount: "KSh 45,000", property: "Kilimani Crest", onTime: 8, initials: "MW" },
];

function AnimatedBar({ value, max, delay, color }: { value: number; max: number; delay: number; color: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const pct = Math.round((value / max) * 100);

  return (
    <div ref={ref} className="flex-1 flex flex-col items-center gap-1 group">
      <div className="relative w-full flex justify-center mb-1">
        <div className="absolute bottom-full mb-1 bg-primary text-white text-[9px] px-2 py-0.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity font-bold whitespace-nowrap">
          ₦{(value / 1000000).toFixed(1)}M
        </div>
        <div className="w-full bg-surface-container-highest rounded-t-lg overflow-hidden" style={{ height: 120 }}>
          <motion.div
            className={`w-full rounded-t-lg ${color}`}
            initial={{ height: 0 }}
            animate={isInView ? { height: `${pct}%` } : {}}
            transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginTop: "auto", display: "block" }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [period, setPeriod] = useState("This Month");
  const [exportLoading, setExportLoading] = useState(false);

  const handleExport = () => {
    setExportLoading(true);
    setTimeout(() => setExportLoading(false), 1500);
  };

  const totalCollected = monthlyData.reduce((a, d) => a + d.collected, 0);
  const totalTarget = monthlyData.reduce((a, d) => a + d.target, 0);
  const collectionRate = Math.round((totalCollected / totalTarget) * 100);
  const maxVal = Math.max(...monthlyData.map((d) => Math.max(d.collected, d.target)));

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins">Reports & Analytics</h1>
          <p className="text-sm text-on-surface-variant mt-0.5">Comprehensive financial performance across your entire portfolio.</p>
        </div>
        <div className="flex gap-2">
          <div className="flex gap-1 bg-white p-1 rounded-xl border border-outline-variant/20 shadow-sm">
            {["This Month", "Last Quarter", "Year to Date"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-premium ${
                  period === p ? "bg-primary text-white shadow-sm" : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <Button variant="secondary" size="sm" loading={exportLoading} onClick={handleExport} className="flex items-center gap-1.5 shrink-0">
            <span className="material-symbols-outlined text-sm">download</span>
            Export PDF
          </Button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Collected",
            value: "₦25.85M",
            sub: "Across 7 months",
            icon: "payments",
            color: "text-secondary",
            bg: "bg-secondary-container/20",
            trend: "+14.2%",
            positive: true,
          },
          {
            label: "Collection Rate",
            value: `${collectionRate}%`,
            sub: "vs. target",
            icon: "trending_up",
            color: "text-primary",
            bg: "bg-primary-fixed/30",
            trend: "+2.1%",
            positive: true,
          },
          {
            label: "Avg Monthly",
            value: "₦4.1M",
            sub: "7-month avg",
            icon: "analytics",
            color: "text-on-tertiary-container",
            bg: "bg-tertiary-fixed/30",
            trend: "+8.7%",
            positive: true,
          },
          {
            label: "Outstanding",
            value: "₦420K",
            sub: "3 overdue invoices",
            icon: "pending_actions",
            color: "text-error",
            bg: "bg-error-container/20",
            trend: "-₦80K vs last month",
            positive: false,
          },
        ].map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card hoverEffect animate className="flex flex-col gap-4 group">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-on-surface-variant leading-tight pr-2">{kpi.label}</span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${kpi.bg} group-hover:scale-110 transition-transform`}>
                  <span className={`material-symbols-outlined text-xl ${kpi.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                    {kpi.icon}
                  </span>
                </div>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary font-poppins">{kpi.value}</p>
                <p className={`text-xs mt-1.5 flex items-center gap-1 font-semibold ${kpi.positive ? "text-secondary" : "text-error"}`}>
                  <span className="material-symbols-outlined text-sm">{kpi.positive ? "trending_up" : "trending_down"}</span>
                  {kpi.trend}
                </p>
                <p className="text-[10px] text-on-surface-variant mt-0.5">{kpi.sub}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Bar Chart: Monthly Collections vs Target */}
        <Card className="lg:col-span-2 flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <h3 className="font-semibold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>bar_chart</span>
              Collections vs. Target (6 Months)
            </h3>
            <div className="flex items-center gap-3 text-[10px] font-semibold">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-secondary inline-block" /> Collected
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-outline-variant/30 inline-block" /> Target
              </span>
            </div>
          </div>

          <div className="flex items-end gap-2 sm:gap-3 h-36 px-2 relative">
            {/* Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="border-t border-dashed border-outline-variant/15 w-full" />
              ))}
            </div>

            {monthlyData.map((bar, i) => (
              <div key={bar.month} className="flex-1 flex flex-col items-center gap-1 group z-10">
                <div className="w-full flex items-end justify-center gap-1" style={{ height: 120 }}>
                  {/* Target bar (background) */}
                  <motion.div
                    className="w-3 sm:w-4 rounded-t-md bg-outline-variant/20 cursor-pointer"
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.round((bar.target / maxVal) * 100)}%` }}
                    transition={{ duration: 0.7, delay: i * 0.08, ease: "easeOut" }}
                    style={{ alignSelf: "flex-end" }}
                  />
                  {/* Collected bar */}
                  <motion.div
                    className={`w-4 sm:w-6 rounded-t-xl cursor-pointer ${
                      bar.current
                        ? "bg-secondary shadow-lg shadow-secondary/25"
                        : "bg-primary-fixed/60 hover:bg-secondary/60"
                    }`}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.round((bar.collected / maxVal) * 100)}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08 + 0.1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ alignSelf: "flex-end" }}
                  />
                </div>
                <span className={`text-[9px] sm:text-[10px] font-bold ${bar.current ? "text-secondary" : "text-on-surface-variant"}`}>
                  {bar.month}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Property Breakdown Donut */}
        <Card className="flex flex-col gap-4">
          <h3 className="font-semibold text-primary flex items-center gap-2 border-b border-outline-variant/15 pb-4">
            <span className="material-symbols-outlined text-secondary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>donut_small</span>
            Revenue by Property
          </h3>
          <div className="flex flex-col gap-3">
            {[
              { name: "Greenwood Villa", amount: "₦2,750,000", pct: 57, color: "bg-primary" },
              { name: "Shomolu Heights", amount: "₦1,440,000", pct: 30, color: "bg-secondary" },
              { name: "Kilimani Crest", amount: "KSh 660,000", pct: 13, color: "bg-on-tertiary-container" },
            ].map((prop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
                className="flex flex-col gap-2"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-primary truncate max-w-[60%]">{prop.name}</span>
                  <span className="text-on-surface-variant font-medium">{prop.pct}%</span>
                </div>
                <div className="h-2 bg-surface-container-highest rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${prop.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${prop.pct}%` }}
                    transition={{ duration: 1, delay: i * 0.1 + 0.4, ease: "easeOut" }}
                  />
                </div>
                <p className="text-[10px] text-on-surface-variant font-semibold">{prop.amount}</p>
              </motion.div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t border-outline-variant/15 pt-4 mt-auto">
            <div className="flex justify-between items-center">
              <p className="text-xs text-on-surface-variant font-semibold">Total Portfolio Revenue</p>
              <p className="font-bold text-primary font-poppins">₦4,850,000</p>
            </div>
            <p className="text-[10px] text-secondary font-semibold mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              +14.2% vs. last month
            </p>
          </div>
        </Card>
      </div>

      {/* Top Tenants + Payment Methods */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Top Tenants */}
        <Card className="flex flex-col gap-5">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <h3 className="font-semibold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>leaderboard</span>
              Top Paying Tenants
            </h3>
            <Badge variant="verified" pulseDot>Live</Badge>
          </div>
          <div className="flex flex-col gap-2">
            {topTenants.map((tenant, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-surface-container-low transition-colors group"
              >
                <span className="text-xs font-bold text-on-surface-variant/40 w-4 text-center shrink-0">
                  #{i + 1}
                </span>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary/40 to-primary/60 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                  {tenant.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-primary text-sm truncate">{tenant.name}</p>
                  <p className="text-[10px] text-on-surface-variant">{tenant.property} · {tenant.onTime} months on time</p>
                </div>
                <p className="font-bold text-primary text-sm shrink-0">{tenant.amount}</p>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Payment Method Breakdown */}
        <Card className="flex flex-col gap-5">
          <div className="border-b border-outline-variant/15 pb-4">
            <h3 className="font-semibold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
              Payment Method Split
            </h3>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { method: "Direct Bank Transfer", pct: 62, amount: "₦3,007,000", icon: "account_balance", color: "bg-primary" },
              { method: "M-Pesa / USSD", pct: 22, amount: "₦1,067,000", icon: "phone_iphone", color: "bg-secondary" },
              { method: "Cash (Logged)", pct: 10, amount: "₦485,000", icon: "payments", color: "bg-on-tertiary-container" },
              { method: "Paystack Gateway", pct: 6, amount: "₦291,000", icon: "credit_card", color: "bg-accent/80" },
            ].map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-sm text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {m.icon}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-1.5">
                    <p className="text-xs font-semibold text-primary truncate max-w-[60%]">{m.method}</p>
                    <p className="text-xs font-bold text-on-surface-variant">{m.pct}%</p>
                  </div>
                  <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${m.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${m.pct}%` }}
                      transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-[10px] text-on-surface-variant mt-1">{m.amount}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Export buttons */}
          <div className="border-t border-outline-variant/15 pt-4 flex gap-2 mt-auto">
            <Button variant="secondary" size="sm" className="flex-1 flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">table_view</span>
              CSV Export
            </Button>
            <Button size="sm" className="flex-1 flex items-center gap-1.5" loading={exportLoading} onClick={handleExport}>
              <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
              PDF Report
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
