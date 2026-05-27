"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Payment {
  id: string;
  tenant: string;
  initials: string;
  unit: string;
  amount: string;
  dueDate: string;
  paidDate?: string;
  method: string;
  status: "Verified" | "Pending Match" | "Overdue";
  type: string;
}

export default function PaymentsPage() {
  const [filter, setFilter] = useState<"All" | "Verified" | "Pending Match" | "Overdue">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [payments, setPayments] = useState<Payment[]>([
    {
      id: "TX-9021", tenant: "Chinedu Okafor", initials: "CO",
      unit: "Greenwood Villa - Apt 3B", amount: "₦250,000",
      dueDate: "May 25, 2026", paidDate: "May 25, 2026",
      method: "Wema Bank Transfer", status: "Verified", type: "Bank Transfer",
    },
    {
      id: "TX-9020", tenant: "Muthoni Mwangi", initials: "MW",
      unit: "Kilimani Crest - Unit A1", amount: "KSh 45,000",
      dueDate: "May 24, 2026", paidDate: "May 24, 2026",
      method: "M-Pesa STK Push", status: "Verified", type: "Mobile Money",
    },
    {
      id: "TX-9019", tenant: "Amara Nwosu", initials: "AN",
      unit: "Greenwood Villa - Apt 5A", amount: "₦250,000",
      dueDate: "May 23, 2026", method: "Direct Bank Deposit",
      status: "Pending Match", type: "Manual Bank",
    },
    {
      id: "TX-9018", tenant: "Babajide Cole", initials: "BC",
      unit: "Shomolu Heights - Unit B4", amount: "₦150,000",
      dueDate: "May 22, 2026", paidDate: "May 22, 2026",
      method: "*384*404# USSD", status: "Verified", type: "USSD",
    },
    {
      id: "TX-9017", tenant: "Kofi Mensah", initials: "KM",
      unit: "Shomolu Heights - Unit A2", amount: "₦120,000",
      dueDate: "May 20, 2026", method: "None",
      status: "Overdue", type: "Unpaid",
    },
    {
      id: "TX-9016", tenant: "Zainab Bello", initials: "ZB",
      unit: "Greenwood Villa - Apt 1A", amount: "₦220,000",
      dueDate: "May 15, 2026", paidDate: "May 14, 2026",
      method: "Cash (Logged)", status: "Verified", type: "Cash",
    },
  ]);

  const handleReconcile = (id: string, tenant: string) => {
    setPayments((prev) =>
      prev.map((pay) =>
        pay.id === id
          ? { ...pay, status: "Verified" as const, paidDate: "Today", method: "Admin Manual Match" }
          : pay
      )
    );
    showBanner(`Successfully matched deposit for ${tenant}! Invoice marked as Paid.`);
  };

  const handleSendReminder = (tenant: string) => {
    showBanner(`WhatsApp notification broadcasted to ${tenant} automatically!`);
  };

  const showBanner = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  const filteredPayments = payments.filter((pay) => {
    const matchesSearch =
      pay.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pay.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pay.id.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === "All") return matchesSearch;
    return pay.status === filter && matchesSearch;
  });

  const statusCounts = {
    All: payments.length,
    Verified: payments.filter((p) => p.status === "Verified").length,
    "Pending Match": payments.filter((p) => p.status === "Pending Match").length,
    Overdue: payments.filter((p) => p.status === "Overdue").length,
  };

  return (
    <div className="flex flex-col gap-6 relative min-h-[calc(100vh-10rem)]">

      {/* Toast */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="fixed top-6 right-6 z-50 bg-primary text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 max-w-sm"
          >
            <span className="material-symbols-outlined text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span className="text-sm font-semibold">{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins">Payments & Reconciliations</h1>
        <p className="text-sm text-on-surface-variant mt-0.5">Track automated bank reconciliations, USSD transactions, and WhatsApp receipts.</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            label: "Reconciled This Month",
            value: "₦4,510,000",
            sub: "5 invoices processed",
            icon: "payments",
            iconColor: "text-secondary",
            iconBg: "bg-secondary-container/20",
          },
          {
            label: "Pending Deposits",
            value: "₦250,000",
            sub: "1 pending matching",
            icon: "pending",
            iconColor: "text-on-tertiary-container",
            iconBg: "bg-tertiary-fixed/30",
          },
          {
            label: "Overdue Accounts",
            value: "₦120,000",
            sub: "1 tenant in arrears",
            icon: "warning",
            iconColor: "text-error",
            iconBg: "bg-error-container/20",
          },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card hoverEffect className="flex flex-col gap-3 group">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold text-on-surface-variant">{stat.label}</span>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${stat.iconBg} group-hover:scale-110 transition-transform`}>
                  <span className={`material-symbols-outlined text-lg ${stat.iconColor}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                    {stat.icon}
                  </span>
                </div>
              </div>
              <p className="text-2xl font-bold text-primary font-poppins">{stat.value}</p>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant/70">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                {stat.sub}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Table Container */}
      <Card className="flex flex-col gap-5">
        {/* Controls */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          {/* Filters */}
          <div className="flex gap-1 bg-surface-container-low p-1 rounded-xl border border-outline-variant/20 overflow-x-auto">
            {(["All", "Verified", "Pending Match", "Overdue"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-premium whitespace-nowrap flex items-center gap-1.5 ${
                  filter === opt
                    ? "bg-primary text-white shadow-sm"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
                }`}
              >
                {opt}
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  filter === opt ? "bg-white/20" : "bg-surface-container-highest/50"
                }`}>
                  {statusCounts[opt]}
                </span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-lg">search</span>
            <input
              type="text"
              placeholder="Search by tenant, unit, or TX ID..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-2 border-outline-variant/30 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/20 focus:border-secondary transition-all placeholder:text-on-surface-variant/40"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-outline-variant/20">
                <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Transaction & Unit</th>
                <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Status</th>
                <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Amount</th>
                <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Paid Date</th>
                <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide">Method</th>
                <th className="text-[10px] font-bold text-on-surface-variant/70 pb-3 uppercase tracking-wide text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/8">
              {filteredPayments.map((pay, i) => (
                <motion.tr
                  key={pay.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-surface-container-low/50 transition-colors group"
                >
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary/40 to-primary/60 flex items-center justify-center text-white text-[10px] font-bold shrink-0">
                        {pay.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-primary text-sm flex items-center gap-2">
                          {pay.tenant}
                          <span className="text-[9px] text-on-surface-variant/60 bg-surface-container px-1.5 py-0.5 rounded font-mono font-normal">{pay.id}</span>
                        </p>
                        <p className="text-[10px] text-on-surface-variant mt-0.5">{pay.unit}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <Badge
                      variant={
                        pay.status === "Verified" ? "verified" :
                        pay.status === "Pending Match" ? "pending" : "overdue"
                      }
                      pulseDot={pay.status === "Verified"}
                      dot={pay.status !== "Verified"}
                    >
                      {pay.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 font-bold text-primary text-sm">{pay.amount}</td>
                  <td className="py-3.5 text-xs font-medium text-on-surface-variant">
                    {pay.paidDate ?? <span className="text-error font-semibold">Unpaid</span>}
                  </td>
                  <td className="py-3.5">
                    <p className="text-xs font-medium text-primary">{pay.method}</p>
                    <p className="text-[9px] text-on-surface-variant/60 font-mono">{pay.type}</p>
                  </td>
                  <td className="py-3.5 text-right">
                    <div className="flex gap-2 justify-end">
                      {pay.status === "Verified" && (
                        <Button variant="secondary" size="xs" className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">download</span> Receipt
                        </Button>
                      )}
                      {pay.status === "Pending Match" && (
                        <Button
                          onClick={() => handleReconcile(pay.id, pay.tenant)}
                          size="xs"
                          className="flex items-center gap-1 bg-secondary hover:bg-secondary/90 border-none text-white"
                        >
                          <span className="material-symbols-outlined text-xs">checklist</span> Reconcile
                        </Button>
                      )}
                      {pay.status === "Overdue" && (
                        <Button
                          onClick={() => handleSendReminder(pay.tenant)}
                          size="xs"
                          variant="danger"
                          className="flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-xs">send_to_mobile</span> Remind
                        </Button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state */}
        {filteredPayments.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-on-surface-variant/40">search_off</span>
            </div>
            <p className="font-semibold text-primary">No transactions found</p>
            <p className="text-xs text-on-surface-variant mt-1 max-w-xs">Try resetting the search or filter query to see all transactions.</p>
            <Button variant="secondary" size="sm" onClick={() => { setFilter("All"); setSearchTerm(""); }} className="mt-4">
              Reset Filters
            </Button>
          </motion.div>
        )}
      </Card>
    </div>
  );
}
