"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Property {
  id: number;
  name: string;
  location: string;
  totalUnits: number;
  occupiedUnits: number;
  monthlyIncome: string;
  currency: string;
}

export default function PropertiesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [properties, setProperties] = useState<Property[]>([
    {
      id: 1, name: "Greenwood Villa", location: "Victoria Island, Lagos",
      totalUnits: 12, occupiedUnits: 11, monthlyIncome: "₦2,750,000", currency: "₦",
    },
    {
      id: 2, name: "Shomolu Heights", location: "Yaba, Lagos",
      totalUnits: 8, occupiedUnits: 8, monthlyIncome: "₦1,440,000", currency: "₦",
    },
    {
      id: 3, name: "Kilimani Crest", location: "Nairobi, Kenya",
      totalUnits: 4, occupiedUnits: 3, monthlyIncome: "KSh 180,000", currency: "KSh ",
    },
  ]);

  // Add Property Form State
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [units, setUnits] = useState("");
  const [rent, setRent] = useState("");
  const [curr, setCurr] = useState("NGN");

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location || !units || !rent) return;
    const newProperty: Property = {
      id: properties.length + 1,
      name, location,
      totalUnits: parseInt(units),
      occupiedUnits: 0,
      monthlyIncome: curr === "NGN" ? `₦0` : `KSh 0`,
      currency: curr === "NGN" ? "₦" : "KSh ",
    };
    setProperties([newProperty, ...properties]);
    setIsModalOpen(false);
    setName(""); setLocation(""); setUnits(""); setRent("");
  };

  const totalUnits = properties.reduce((a, p) => a + p.totalUnits, 0);
  const occupiedUnits = properties.reduce((a, p) => a + p.occupiedUnits, 0);
  const overallOccupancy = totalUnits ? Math.round((occupiedUnits / totalUnits) * 100) : 0;

  return (
    <div className="flex flex-col gap-6 relative min-h-[calc(100vh-10rem)]">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins">Properties Portfolio</h1>
          <p className="text-sm text-on-surface-variant mt-0.5">Manage your assets, track vacancies, and add properties.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} shimmer className="flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">add_box</span>
          <span className="hidden sm:inline">Add Property</span>
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Properties", value: properties.length, icon: "domain", color: "text-primary", bg: "bg-primary-fixed/30" },
          { label: "Total Units", value: totalUnits, icon: "apartment", color: "text-secondary", bg: "bg-secondary-container/20" },
          { label: "Occupied", value: occupiedUnits, icon: "person", color: "text-secondary", bg: "bg-secondary-container/20" },
          { label: "Occupancy", value: `${overallOccupancy}%`, icon: "trending_up", color: "text-primary", bg: "bg-primary-fixed/30" },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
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

      {/* Property Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop, i) => {
          const occupancyPercentage = Math.round((prop.occupiedUnits / prop.totalUnits) * 100);
          const isFull = occupancyPercentage === 100;
          return (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card hoverEffect className="overflow-hidden border border-outline-variant/15 p-0 h-full flex flex-col justify-between group">
                <div>
                  {/* Image/Header area */}
                  <div className="h-40 relative overflow-hidden bg-gradient-to-br from-primary/10 to-secondary/10">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="material-symbols-outlined text-6xl text-primary/10" style={{ fontVariationSettings: "'FILL' 1" }}>domain</span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <Badge variant={isFull ? "verified" : "warning"} pulseDot={isFull} dot={!isFull}>
                        {occupancyPercentage}% Occupied
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <Badge variant="info" className="bg-primary text-white border-none">
                        {prop.totalUnits} Units
                      </Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col gap-4">
                    <div>
                      <h3 className="font-bold text-primary text-lg font-poppins mb-1">{prop.name}</h3>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1 font-medium">
                        <span className="material-symbols-outlined text-xs text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>location_on</span>
                        {prop.location}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-outline-variant/15 pt-4">
                      <div className="bg-surface-container-low rounded-xl p-3">
                        <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-wide">Units Filled</p>
                        <p className="text-lg font-bold text-primary font-poppins mt-0.5">
                          {prop.occupiedUnits}/{prop.totalUnits}
                        </p>
                      </div>
                      <div className="bg-surface-container-low rounded-xl p-3">
                        <p className="text-[9px] text-on-surface-variant uppercase font-bold tracking-wide">Monthly</p>
                        <p className="text-lg font-bold text-secondary font-poppins mt-0.5">{prop.monthlyIncome}</p>
                      </div>
                    </div>

                    {/* Occupancy bar */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-semibold text-on-surface-variant">Occupancy</span>
                        <span className={`font-bold ${isFull ? "text-secondary" : "text-primary"}`}>{occupancyPercentage}%</span>
                      </div>
                      <div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${isFull ? "bg-secondary" : "bg-primary"}`}
                          initial={{ width: "0%" }}
                          animate={{ width: `${occupancyPercentage}%` }}
                          transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 pb-5 flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1">
                    <span className="material-symbols-outlined text-sm">apartment</span>
                    View Units
                  </Button>
                  <Button size="sm" className="flex-1">
                    <span className="material-symbols-outlined text-sm">edit</span>
                    Quick Edit
                  </Button>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {properties.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-outline-variant/25 rounded-3xl bg-white max-w-lg mx-auto"
        >
          <div className="w-20 h-20 rounded-3xl bg-surface-container-low flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant/30">domain_disabled</span>
          </div>
          <h3 className="font-bold text-primary text-lg font-poppins mb-2">No Properties Yet</h3>
          <p className="text-sm text-on-surface-variant mb-6 max-w-xs">
            Get started by adding your first building, apartments, or house to start tracking collections.
          </p>
          <Button onClick={() => setIsModalOpen(true)} shimmer>
            <span className="material-symbols-outlined text-lg">add_box</span>
            Add Your First Property
          </Button>
        </motion.div>
      )}

      {/* ── Add Property Modal ────────────────────────── */}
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
              className="bg-white rounded-3xl p-7 sm:p-8 w-full max-w-lg shadow-2xl relative z-10 border border-outline-variant/15 flex flex-col gap-6"
            >
              <div className="flex justify-between items-start border-b border-outline-variant/15 pb-4">
                <div>
                  <h3 className="font-bold text-primary text-lg font-poppins">Add Property</h3>
                  <p className="text-xs text-on-surface-variant mt-0.5">Register a new property inside your portfolio.</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-outline-variant/20 flex items-center justify-center hover:bg-surface-container transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <form onSubmit={handleAddProperty} className="flex flex-col gap-4">
                <Input label="Property Name" placeholder="e.g. Oakwood Heights" value={name} onChange={(e) => setName(e.target.value)} required />
                <Input label="Location / Address" placeholder="e.g. Yaba, Lagos" value={location} onChange={(e) => setLocation(e.target.value)} required />

                <div className="grid grid-cols-2 gap-4">
                  <Input label="Total Units" type="number" placeholder="e.g. 10" value={units} onChange={(e) => setUnits(e.target.value)} required />
                  <Input label="Average Rent" type="number" placeholder="e.g. 120000" value={rent} onChange={(e) => setRent(e.target.value)} required />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Currency</label>
                  <select
                    className="w-full px-4 py-3 bg-white border-2 border-outline-variant/50 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all cursor-pointer"
                    value={curr}
                    onChange={(e) => setCurr(e.target.value)}
                  >
                    <option value="NGN">🇳🇬 Nigerian Naira (₦)</option>
                    <option value="KES">🇰🇪 Kenyan Shilling (KSh)</option>
                  </select>
                </div>

                <div className="flex justify-end gap-3 border-t border-outline-variant/15 pt-5 mt-2">
                  <Button variant="ghost" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                  <Button type="submit" shimmer>Register Property</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
