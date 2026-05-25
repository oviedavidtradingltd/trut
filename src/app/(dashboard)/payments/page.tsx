"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Payment {
  id: string;
  tenant: string;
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
      id: "TX-9021",
      tenant: "Chinedu Okafor",
      unit: "Greenwood Villa - Apt 3B",
      amount: "₦250,000",
      dueDate: "May 25, 2026",
      paidDate: "May 25, 2026",
      method: "Wema Bank Transfer",
      status: "Verified",
      type: "Bank Transfer"
    },
    {
      id: "TX-9020",
      tenant: "Muthoni Mwangi",
      unit: "Kilimani Crest - Unit A1",
      amount: "KSh 45,000",
      dueDate: "May 24, 2026",
      paidDate: "May 24, 2026",
      method: "M-Pesa STK Push",
      status: "Verified",
      type: "Mobile Money"
    },
    {
      id: "TX-9019",
      tenant: "Amara Nwosu",
      unit: "Greenwood Villa - Apt 5A",
      amount: "₦250,000",
      dueDate: "May 23, 2026",
      method: "Direct Bank Deposit",
      status: "Pending Match",
      type: "Manual Bank"
    },
    {
      id: "TX-9018",
      tenant: "Babajide Cole",
      unit: "Shomolu Heights - Unit B4",
      amount: "₦150,000",
      dueDate: "May 22, 2026",
      paidDate: "May 22, 2026",
      method: "*384*404# USSD",
      status: "Verified",
      type: "USSD"
    },
    {
      id: "TX-9017",
      tenant: "Kofi Mensah",
      unit: "Shomolu Heights - Unit A2",
      amount: "₦120,000",
      dueDate: "May 20, 2026",
      method: "None",
      status: "Overdue",
      type: "Unpaid"
    },
    {
      id: "TX-9016",
      tenant: "Zainab Bello",
      unit: "Greenwood Villa - Apt 1A",
      amount: "₦220,000",
      dueDate: "May 15, 2026",
      paidDate: "May 14, 2026",
      method: "Cash (Logged)",
      status: "Verified",
      type: "Cash"
    }
  ]);

  const handleReconcile = (id: string, tenant: string) => {
    setPayments(prev => 
      prev.map(pay => 
        pay.id === id 
          ? { ...pay, status: "Verified", paidDate: "Today", method: "Admin Manual Match" } 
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
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  const filteredPayments = payments.filter(pay => {
    const matchesSearch = pay.tenant.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pay.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          pay.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === "All") return matchesSearch;
    return pay.status === filter && matchesSearch;
  });

  return (
    <div className="flex flex-col gap-8 relative min-h-[calc(100vh-10rem)]">
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-6 right-6 z-50 bg-primary text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3"
          >
            <span className="material-symbols-outlined text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span className="font-label-md text-sm font-semibold">{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header and stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-primary">Payments & Reconciliations</h1>
          <p className="text-body-md text-on-surface-variant">Track automated bank reconciliations, USSD transactions, and WhatsApp receipts.</p>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="flex flex-col gap-2">
          <span className="font-label-sm text-on-surface-variant">Reconciled Rent This Month</span>
          <p className="text-3xl font-bold text-primary">₦4,510,000</p>
          <div className="flex items-center gap-1.5 text-xs text-secondary mt-1 font-semibold">
            <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span> 5 invoices processed
          </div>
        </Card>
        <Card className="flex flex-col gap-2">
          <span className="font-label-sm text-on-surface-variant">Direct Deposit Disputes</span>
          <p className="text-3xl font-bold text-primary">₦250,000</p>
          <div className="flex items-center gap-1.5 text-xs text-on-tertiary-container mt-1 font-semibold bg-tertiary-fixed/30 px-2 py-0.5 rounded-full w-max">
            <span className="material-symbols-outlined text-xs">pending</span> 1 Pending matching
          </div>
        </Card>
        <Card className="flex flex-col gap-2">
          <span className="font-label-sm text-on-surface-variant">Unpaid / Overdue Accounts</span>
          <p className="text-3xl font-bold text-error">₦120,000</p>
          <div className="flex items-center gap-1.5 text-xs text-error mt-1 font-semibold">
            <span className="material-symbols-outlined text-xs">warning</span> 1 Tenant in arrears
          </div>
        </Card>
      </div>

      {/* Filter and Table Container */}
      <Card className="flex flex-col gap-6">
        {/* Table Controls */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          {/* Status filter buttons */}
          <div className="flex gap-1.5 bg-surface-container-low p-1 rounded-xl border border-outline-variant/30 overflow-x-auto">
            {(["All", "Verified", "Pending Match", "Overdue"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-4 py-2 rounded-lg font-label-md text-xs transition-all whitespace-nowrap ${
                  filter === opt
                    ? "bg-secondary text-white font-bold"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/70 text-lg">search</span>
            <input
              type="text"
              placeholder="Search by tenant or unit..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface border border-outline-variant/50 rounded-xl font-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Payments Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-outline-variant/30">
                <th className="font-label-sm text-xs text-on-surface-variant pb-4 uppercase">Transaction & Unit</th>
                <th className="font-label-sm text-xs text-on-surface-variant pb-4 uppercase">Status</th>
                <th className="font-label-sm text-xs text-on-surface-variant pb-4 uppercase">Rent Due</th>
                <th className="font-label-sm text-xs text-on-surface-variant pb-4 uppercase">Paid Date</th>
                <th className="font-label-sm text-xs text-on-surface-variant pb-4 uppercase">Method</th>
                <th className="font-label-sm text-xs text-on-surface-variant pb-4 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              {filteredPayments.map((pay) => (
                <tr key={pay.id} className="hover:bg-surface/50 transition-colors">
                  <td className="py-4">
                    <div>
                      <p className="font-body-md font-bold text-primary text-sm flex items-center gap-1.5">
                        {pay.tenant}
                        <span className="text-[10px] text-on-surface-variant bg-surface-container px-2 py-0.5 rounded font-normal font-mono">{pay.id}</span>
                      </p>
                      <p className="text-xs text-on-surface-variant mt-0.5">{pay.unit}</p>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                      pay.status === "Verified"
                        ? "bg-secondary-container/20 text-secondary"
                        : pay.status === "Pending Match"
                        ? "bg-tertiary-fixed/30 text-on-tertiary-container"
                        : "bg-error-container/20 text-error"
                    }`}>
                      {pay.status}
                    </span>
                  </td>
                  <td className="py-4 font-semibold text-primary text-sm">{pay.amount}</td>
                  <td className="py-4 text-xs font-medium text-on-surface-variant">
                    {pay.paidDate ? pay.paidDate : <span className="text-error font-semibold">Unpaid</span>}
                  </td>
                  <td className="py-4">
                    <p className="text-xs font-semibold text-primary">{pay.method}</p>
                    <p className="text-[10px] text-on-surface-variant font-mono">{pay.type}</p>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      {pay.status === "Verified" && (
                        <Button variant="secondary" size="sm" className="flex items-center gap-1 py-1.5 text-xs">
                          <span className="material-symbols-outlined text-xs">download</span> Receipt
                        </Button>
                      )}
                      {pay.status === "Pending Match" && (
                        <Button 
                          onClick={() => handleReconcile(pay.id, pay.tenant)} 
                          size="sm" 
                          className="flex items-center gap-1 py-1.5 text-xs bg-secondary hover:bg-secondary/90 border-none"
                        >
                          <span className="material-symbols-outlined text-xs">checklist</span> Reconcile
                        </Button>
                      )}
                      {pay.status === "Overdue" && (
                        <Button 
                          onClick={() => handleSendReminder(pay.tenant)} 
                          size="sm" 
                          className="flex items-center gap-1 py-1.5 text-xs bg-error hover:bg-error/90 border-none"
                        >
                          <span className="material-symbols-outlined text-xs">send_to_mobile</span> Remind
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state when no payments match filters */}
        {filteredPayments.length === 0 && (
          <div className="text-center py-12 flex flex-col items-center">
            <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-3">search_off</span>
            <p className="text-sm font-semibold text-primary">No transactions found matching your filters.</p>
            <p className="text-xs text-on-surface-variant mt-1">Try resetting the search or filter query.</p>
          </div>
        )}
      </Card>
    </div>
  );
}
