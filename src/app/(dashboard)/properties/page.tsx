"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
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
  image: string;
}

export default function PropertiesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [properties, setProperties] = useState<Property[]>([
    {
      id: 1,
      name: "Greenwood Villa",
      location: "Victoria Island, Lagos",
      totalUnits: 12,
      occupiedUnits: 11,
      monthlyIncome: "₦2,750,000",
      currency: "₦",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 2,
      name: "Shomolu Heights",
      location: "Yaba, Lagos",
      totalUnits: 8,
      occupiedUnits: 8,
      monthlyIncome: "₦1,440,000",
      currency: "₦",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&auto=format&fit=crop&q=60"
    },
    {
      id: 3,
      name: "Kilimani Crest",
      location: "Nairobi, Kenya",
      totalUnits: 4,
      occupiedUnits: 3,
      monthlyIncome: "KSh 180,000",
      currency: "KSh ",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&auto=format&fit=crop&q=60"
    }
  ]);

  // Add Property State Form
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
      name,
      location,
      totalUnits: parseInt(units),
      occupiedUnits: 0,
      monthlyIncome: curr === "NGN" ? `₦0` : `KSh 0`,
      currency: curr === "NGN" ? "₦" : "KSh ",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&auto=format&fit=crop&q=60"
    };

    setProperties([newProperty, ...properties]);
    setIsModalOpen(false);

    // Reset Form
    setName("");
    setLocation("");
    setUnits("");
    setRent("");
  };

  return (
    <div className="flex flex-col gap-8 relative min-h-[calc(100vh-10rem)]">
      {/* Header and Add button */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-primary">Properties Portfolio</h1>
          <p className="text-body-md text-on-surface-variant">Manage your assets, track vacancies, and add properties.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <span className="material-symbols-outlined text-xl">add_box</span>
          <span className="hidden sm:inline">Add Property</span>
        </Button>
      </div>

      {/* Grid of properties */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((prop, i) => {
          const occupancyPercentage = Math.round((prop.occupiedUnits / prop.totalUnits) * 100);
          return (
            <motion.div
              key={prop.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card hoverEffect className="overflow-hidden border border-outline-variant/20 p-0 h-full flex flex-col justify-between">
                <div>
                  <div className="h-48 relative overflow-hidden bg-surface-container-highest">
                    <img 
                      src={prop.image} 
                      alt={prop.name} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white font-bold text-xs px-3 py-1.5 rounded-full shadow-lg">
                      {occupancyPercentage}% Occupied
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col gap-4">
                    <div>
                      <h3 className="font-headline-md text-lg font-bold text-primary mb-1">{prop.name}</h3>
                      <p className="text-xs text-on-surface-variant flex items-center gap-1 font-medium">
                        <span className="material-symbols-outlined text-xs text-secondary">location_on</span>
                        {prop.location}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 border-y border-outline-variant/20 py-4">
                      <div>
                        <p className="text-[10px] text-on-surface-variant uppercase font-semibold">Units</p>
                        <p className="font-headline-sm text-sm text-primary font-bold mt-0.5">
                          {prop.occupiedUnits} / {prop.totalUnits} Units
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] text-on-surface-variant uppercase font-semibold">Monthly Collected</p>
                        <p className="font-headline-sm text-sm text-secondary font-bold mt-0.5">
                          {prop.monthlyIncome}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-on-surface-variant">Occupancy Rate</span>
                        <span className="font-bold text-primary">{occupancyPercentage}%</span>
                      </div>
                      <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-secondary h-full rounded-full transition-all duration-500" 
                          style={{ width: `${occupancyPercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex gap-2">
                  <Button variant="secondary" className="flex-1 py-2 text-xs">
                    View Units
                  </Button>
                  <Button className="flex-1 py-2 text-xs">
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
        <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-outline-variant/30 rounded-3xl bg-white max-w-lg mx-auto">
          <span className="material-symbols-outlined text-6xl text-secondary mb-4">domain_disabled</span>
          <h3 className="font-headline-sm text-lg font-bold text-primary mb-2">No Properties Registered Yet</h3>
          <p className="text-on-surface-variant text-body-sm mb-6">
            Get started by adding your first building, apartments, or house to track collections.
          </p>
          <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xl">add_box</span>
            Add Your First Property
          </Button>
        </div>
      )}

      {/* Add Property Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
            />
            {/* Modal Body */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-lg shadow-2xl relative z-10 border border-outline-variant/20 flex flex-col gap-6"
            >
              <div className="flex justify-between items-start border-b border-outline-variant/20 pb-4">
                <div>
                  <h3 className="font-headline-sm text-lg font-bold text-primary">Add Property</h3>
                  <p className="text-xs text-on-surface-variant">Register a new property inside your portfolio.</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <form onSubmit={handleAddProperty} className="flex flex-col gap-4">
                <Input
                  label="Property Name"
                  placeholder="e.g. Oakwood Heights"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                
                <Input
                  label="Location / Address"
                  placeholder="e.g. Yaba, Lagos"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />

                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Total Units"
                    type="number"
                    placeholder="e.g. 10"
                    value={units}
                    onChange={(e) => setUnits(e.target.value)}
                    required
                  />
                  <Input
                    label="Average Rent"
                    type="number"
                    placeholder="e.g. 120000"
                    value={rent}
                    onChange={(e) => setRent(e.target.value)}
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label-sm text-label-sm text-on-surface-variant">Currency</label>
                  <select
                    className="w-full px-4 py-3 bg-white border border-outline-variant/50 rounded-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                    value={curr}
                    onChange={(e) => setCurr(e.target.value)}
                  >
                    <option value="NGN">🇳🇬 Nigerian Naira (₦)</option>
                    <option value="KES">🇰🇪 Kenyan Shilling (KSh)</option>
                  </select>
                </div>

                <div className="flex justify-end gap-2 border-t border-outline-variant/20 pt-6 mt-2">
                  <Button variant="secondary" type="button" onClick={() => setIsModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">
                    Register Property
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
