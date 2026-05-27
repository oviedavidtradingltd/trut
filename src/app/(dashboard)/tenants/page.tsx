"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Tenant {
  id: string;
  name: string;
  initials: string;
  unit: string;
  property: string;
  phone: string;
  rentAmount: string;
  dueDate: string;
  status: "Current" | "Overdue" | "Vacating";
  leaseEnd: string;
  monthsResided: number;
  currency: string;
}

const initialTenants: Tenant[] = [
  {
    id: "TNT-001",
    name: "Chinedu Okafor",
    initials: "CO",
    unit: "Apt 3B",
    property: "Greenwood Villa",
    phone: "+234 803 123 4567",
    rentAmount: "₦250,000",
    dueDate: "1st of every month",
    status: "Current",
    leaseEnd: "Dec 31, 2026",
    monthsResided: 14,
    currency: "NGN",
  },
  {
    id: "TNT-002",
    name: "Muthoni Mwangi",
    initials: "MW",
    unit: "Unit A1",
    property: "Kilimani Crest",
    phone: "+254 712 345 678",
    rentAmount: "KSh 45,000",
    dueDate: "5th of every month",
    status: "Current",
    leaseEnd: "Mar 31, 2026",
    monthsResided: 8,
    currency: "KES",
  },
  {
    id: "TNT-003",
    name: "Amara Nwosu",
    initials: "AN",
    unit: "Apt 5A",
    property: "Greenwood Villa",
    phone: "+234 807 654 3210",
    rentAmount: "₦250,000",
    dueDate: "1st of every month",
    status: "Overdue",
    leaseEnd: "Jun 30, 2026",
    monthsResided: 3,
    currency: "NGN",
  },
  {
    id: "TNT-004",
    name: "Babajide Cole",
    initials: "BC",
    unit: "Unit B4",
    property: "Shomolu Heights",
    phone: "+234 701 234 5678",
    rentAmount: "₦150,000",
    dueDate: "22nd of every month",
    status: "Current",
    leaseEnd: "Sep 30, 2026",
    monthsResided: 22,
    currency: "NGN",
  },
  {
    id: "TNT-005",
    name: "Kofi Mensah",
    initials: "KM",
    unit: "Unit A2",
    property: "Shomolu Heights",
    phone: "+234 803 987 6543",
    rentAmount: "₦120,000",
    dueDate: "20th of every month",
    status: "Overdue",
    leaseEnd: "Oct 31, 2026",
    monthsResided: 6,
    currency: "NGN",
  },
  {
    id: "TNT-006",
    name: "Zainab Bello",
    initials: "ZB",
    unit: "Apt 1A",
    property: "Greenwood Villa",
    phone: "+234 805 111 2222",
    rentAmount: "₦220,000",
    dueDate: "15th of every month",
    status: "Vacating",
    leaseEnd: "Jun 30, 2026",
    monthsResided: 19,
    currency: "NGN",
  },
];

const GRADIENT_COLORS = [
  "from-secondary/40 to-primary/60",
  "from-primary/40 to-secondary/60",
  "from-accent/40 to-secondary/60",
  "from-secondary/50 to-primary/80",
  "from-primary/50 to-accent/40",
  "from-on-tertiary-container/30 to-secondary/50",
];

export default function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>(initialTenants);
  const [filter, setFilter] = useState<"All" | "Current" | "Overdue" | "Vacating">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [expandedTenant, setExpandedTenant] = useState<string | null>(null);

  // Add Tenant Form
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [unit, setUnit] = useState("");
  const [property, setProperty] = useState("");
  const [rentAmt, setRentAmt] = useState("");
  const [leaseEnd, setLeaseEnd] = useState("");

  const showToast = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const handleAddTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !unit || !property || !rentAmt) return;
    const newTenant: Tenant = {
      id: `TNT-00${tenants.length + 1}`,
      name,
      initials: name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2),
      unit,
      property,
      phone,
      rentAmount: `₦${parseInt(rentAmt).toLocaleString()}`,
      dueDate: "1st of every month",
      status: "Current",
      leaseEnd: leaseEnd || "Dec 31, 2026",
      monthsResided: 0,
      currency: "NGN",
    };
    setTenants([newTenant, ...tenants]);
    setIsModalOpen(false);
    setName(""); setPhone(""); setUnit(""); setProperty(""); setRentAmt(""); setLeaseEnd("");
    showToast(`${name} has been added and WhatsApp setup message sent!`);
  };

  const handleRemind = (tenantName: string) => {
    showToast(`WhatsApp reminder dispatched to ${tenantName} ✅`);
  };

  const filteredTenants = tenants.filter((t) => {
    const matchSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.unit.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.property.toLowerCase().includes(searchTerm.toLowerCase());
    if (filter === "All") return matchSearch;
    return t.status === filter && matchSearch;
  });

  const counts = {
    All: tenants.length,
    Current: tenants.filter((t) => t.status === "Current").length,
    Overdue: tenants.filter((t) => t.status === "Overdue").length,
    Vacating: tenants.filter((t) => t.status === "Vacating").length,
  };

  return (
    <div className="flex flex-col gap-6 relative min-h-[calc(100vh-10rem)]">

      {/* Toast */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="fixed top-6 right-6 z-50 bg-primary text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center gap-3 max-w-sm"
          >
            <span className="material-symbols-outlined text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span className="text-sm font-semibold">{successMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins">Tenant Management</h1>
          <p className="text-sm text-on-surface-variant mt-0.5">Manage your tenants, send reminders, and track lease status.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} shimmer className="flex items-center gap-2 shrink-0">
          <span className="material-symbols-outlined text-lg">person_add</span>
          <span className="hidden sm:inline">Add Tenant</span>
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Tenants", value: counts.All, icon: "people", color: "text-primary", bg: "bg-primary-fixed/30" },
          { label: "Current", value: counts.Current, icon: "verified_user", color: "text-secondary", bg: "bg-secondary-container/20" },
          { label: "Overdue", value: counts.Overdue, icon: "warning", color: "text-error", bg: "bg-error-container/20" },
          { label: "Vacating Soon", value: counts.Vacating, icon: "move_out", color: "text-on-tertiary-container", bg: "bg-tertiary-fixed/30" },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <Card size="sm" className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
                <span className={`material-symbols-outlined text-xl ${s.color}`} style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant/70 uppercase tracking-wide">{s.label}</p>
                <p className="text-xl font-bold text-primary font-poppins">{s.value}</p>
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
            {(["All", "Current", "Overdue", "Vacating"] as const).map((opt) => (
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
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${filter === opt ? "bg-white/20" : "bg-surface-container-highest/50"}`}>
                  {counts[opt]}
                </span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant/50 text-lg">search</span>
            <input
              type="text"
              placeholder="Search by name, unit, property..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-2 border-outline-variant/30 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/20 focus:border-secondary transition-all placeholder:text-on-surface-variant/40"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Tenant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredTenants.map((tenant, i) => {
              const isExpanded = expandedTenant === tenant.id;
              const gradientClass = GRADIENT_COLORS[i % GRADIENT_COLORS.length];
              return (
                <motion.div
                  key={tenant.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className={`border rounded-2xl overflow-hidden transition-premium group ${
                    tenant.status === "Overdue"
                      ? "border-error/20"
                      : tenant.status === "Vacating"
                      ? "border-on-tertiary-container/20"
                      : "border-outline-variant/20"
                  }`}
                >
                  {/* Card Header */}
                  <div className="p-5 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${gradientClass} flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm`}>
                          {tenant.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-primary text-sm truncate">{tenant.name}</p>
                          <p className="text-[10px] text-on-surface-variant flex items-center gap-1 mt-0.5">
                            <span className="material-symbols-outlined text-[10px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
                            {tenant.property} · {tenant.unit}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          tenant.status === "Current" ? "verified" :
                          tenant.status === "Overdue" ? "overdue" : "warning"
                        }
                        pulseDot={tenant.status === "Current"}
                        dot={tenant.status !== "Current"}
                      >
                        {tenant.status}
                      </Badge>
                    </div>

                    {/* Rent info */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-surface-container-low rounded-xl p-3">
                        <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-wide">Monthly Rent</p>
                        <p className="text-base font-bold text-primary font-poppins mt-0.5">{tenant.rentAmount}</p>
                      </div>
                      <div className="bg-surface-container-low rounded-xl p-3">
                        <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-wide">Lease Ends</p>
                        <p className="text-xs font-semibold text-primary mt-0.5">{tenant.leaseEnd}</p>
                      </div>
                    </div>

                    {/* Expanded content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-2.5 pt-2 border-t border-outline-variant/15">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-on-surface-variant font-medium flex items-center gap-1">
                                <span className="material-symbols-outlined text-xs">phone</span>
                                {tenant.phone}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-on-surface-variant font-medium">Due Date</span>
                              <span className="font-semibold text-primary">{tenant.dueDate}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-on-surface-variant font-medium">Months Resided</span>
                              <span className="font-semibold text-secondary">{tenant.monthsResided} months</span>
                            </div>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-on-surface-variant font-medium">Tenant ID</span>
                              <span className="font-mono text-on-surface-variant/60 bg-surface-container px-1.5 py-0.5 rounded text-[10px]">{tenant.id}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Actions */}
                    <div className="flex gap-2 flex-wrap">
                      {tenant.status === "Overdue" && (
                        <Button
                          onClick={() => handleRemind(tenant.name)}
                          size="xs"
                          variant="danger"
                          className="flex items-center gap-1 flex-1"
                        >
                          <span className="material-symbols-outlined text-xs">send_to_mobile</span>
                          WhatsApp Remind
                        </Button>
                      )}
                      {tenant.status !== "Overdue" && (
                        <Button size="xs" variant="secondary" className="flex items-center gap-1 flex-1">
                          <span className="material-symbols-outlined text-xs">receipt_long</span>
                          Receipt
                        </Button>
                      )}
                      <Button
                        size="xs"
                        variant="ghost"
                        onClick={() => setExpandedTenant(isExpanded ? null : tenant.id)}
                        className="flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-xs">{isExpanded ? "expand_less" : "expand_more"}</span>
                        {isExpanded ? "Less" : "More"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredTenants.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16 flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-surface-container-low flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-on-surface-variant/40">person_search</span>
            </div>
            <p className="font-semibold text-primary">No tenants found</p>
            <p className="text-xs text-on-surface-variant mt-1 max-w-xs">Try adjusting your search or filter.</p>
            <Button variant="secondary" size="sm" onClick={() => { setFilter("All"); setSearchTerm(""); }} className="mt-4">
              Reset Filters
            </Button>
          </motion.div>
        )}
      </Card>

      {/* ── Add Tenant Modal ─────────────────────────── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="bg-white rounded-3xl p-7 sm:p-8 w-full max-w-lg shadow-2xl relative z-10 border border-outline-variant/15 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start border-b border-outline-variant/15 pb-4">
                <div>
                  <h3 className="font-bold text-primary text-lg font-poppins">Add New Tenant</h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">Tenant will receive an onboarding WhatsApp message automatically.</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-outline-variant/20 flex items-center justify-center hover:bg-surface-container transition-colors shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <form onSubmit={handleAddTenant} className="flex flex-col gap-4">
                <Input label="Full Name" placeholder="e.g. Chukwuma Obi" value={name} onChange={(e) => setName(e.target.value)} required />
                <Input label="Phone Number (WhatsApp)" placeholder="e.g. +234 803 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} required />

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Unit Name / No." placeholder="e.g. Apt 4B" value={unit} onChange={(e) => setUnit(e.target.value)} required />
                  <Input label="Property Name" placeholder="e.g. Greenwood Villa" value={property} onChange={(e) => setProperty(e.target.value)} required />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Monthly Rent (₦)" type="number" placeholder="e.g. 150000" value={rentAmt} onChange={(e) => setRentAmt(e.target.value)} required />
                  <Input label="Lease End Date" type="date" value={leaseEnd} onChange={(e) => setLeaseEnd(e.target.value)} />
                </div>

                {/* WhatsApp preview */}
                <div className="bg-[#e5ddd5] rounded-2xl p-4 space-y-2 text-xs">
                  <p className="text-on-surface-variant font-semibold mb-2">📱 Auto WhatsApp Preview</p>
                  <div className="bg-white rounded-xl rounded-tl-sm px-3 py-2 shadow-sm max-w-[90%]">
                    Hello <strong>{name || "{name}"}</strong>! Welcome to TrustLedger. Your unit <strong>{unit || "{unit}"}</strong> at <strong>{property || "{property}"}</strong> is registered. Your virtual bank account for rent payment will be sent shortly.
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-outline-variant/15 pt-5 mt-2">
                  <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button type="submit" shimmer>
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>person_add</span>
                    Add & Send Welcome
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
