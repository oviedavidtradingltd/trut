"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { motion } from "framer-motion";
import { useState } from "react";

export default function DashboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("This Month");

  const stats = [
    {
      title: "Total Rent Collected",
      value: "₦4,850,000",
      change: "+14.2% vs last month",
      isPositive: true,
      icon: "payments",
      color: "text-secondary bg-secondary-container/20"
    },
    {
      title: "Occupancy Rate",
      value: "95.8%",
      change: "23 of 24 units occupied",
      isPositive: true,
      icon: "home_work",
      color: "text-primary bg-primary-fixed/30"
    },
    {
      title: "Pending Collections",
      value: "₦420,000",
      change: "3 invoices overdue",
      isPositive: false,
      icon: "pending_actions",
      color: "text-error bg-error-container/20"
    },
    {
      title: "Open Repairs",
      value: "2 Tickets",
      change: "1 assigned to plumber",
      isPositive: true,
      icon: "handyman",
      color: "text-on-tertiary-container bg-tertiary-fixed/30"
    }
  ];

  const recentTransactions = [
    {
      id: "TX-9021",
      tenant: "Chinedu Okafor",
      unit: "Greenwood Villa - Apt 3B",
      amount: "₦250,000",
      method: "Bank Transfer (Wema Bank Matching)",
      status: "Verified",
      date: "Today, 10:14 AM"
    },
    {
      id: "TX-9020",
      tenant: "Muthoni Mwangi",
      unit: "Shomolu Heights - Unit A1",
      amount: "₦180,000",
      method: "M-Pesa STK Push",
      status: "Verified",
      date: "Yesterday, 4:32 PM"
    },
    {
      id: "TX-9019",
      tenant: "Amara Nwosu",
      unit: "Greenwood Villa - Apt 5A",
      amount: "₦250,000",
      method: "Bank Transfer (Manual)",
      status: "Pending Match",
      date: "May 23, 2:15 PM"
    },
    {
      id: "TX-9018",
      tenant: "Babajide Cole",
      unit: "Shomolu Heights - Unit B4",
      amount: "₦150,000",
      method: "USSD Code (*384*404#)",
      status: "Verified",
      date: "May 22, 11:05 AM"
    }
  ];

  const maintenanceRequests = [
    {
      id: "MNT-102",
      title: "Leaking Sink in Kitchen",
      property: "Greenwood Villa - Apt 3B",
      priority: "High",
      status: "In Progress",
      date: "May 24"
    },
    {
      id: "MNT-101",
      title: "AC Unit Not Cooling",
      property: "Shomolu Heights - Unit B4",
      priority: "Medium",
      status: "Logged",
      date: "May 22"
    }
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Upper Header Welcome */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-primary">Portfolio Overview</h1>
          <p className="text-body-md text-on-surface-variant">Here is a quick look at how your properties are performing.</p>
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-xl border border-outline-variant/30 shadow-sm self-stretch sm:self-auto">
          {["This Month", "Last Quarter", "Year to Date"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg font-label-md text-xs transition-all ${
                selectedPeriod === period
                  ? "bg-secondary text-white font-bold"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card hoverEffect className="flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <span className="font-label-md text-sm text-on-surface-variant font-medium">{stat.title}</span>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <span className="material-symbols-outlined">{stat.icon}</span>
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className={`text-xs mt-1.5 flex items-center gap-1 font-semibold ${
                  stat.isPositive ? "text-secondary" : "text-error"
                }`}>
                  <span className="material-symbols-outlined text-xs">
                    {stat.isPositive ? "trending_up" : "trending_down"}
                  </span>
                  {stat.change}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Grid: Collections Graph & Operations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Collections Chart Card */}
        <Card className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
            <h3 className="font-headline-sm text-lg font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">analytics</span>
              Rent Collection Collection Trends
            </h3>
            <span className="text-xs font-semibold text-secondary flex items-center gap-1 bg-secondary-container/10 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span> Active Matching
            </span>
          </div>

          {/* Pure CSS Bar Graph Mock */}
          <div className="flex flex-col justify-between h-64 mt-4">
            <div className="flex-1 flex items-end justify-between gap-4 sm:gap-8 px-2 relative">
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                <div className="border-t border-outline-variant/10 w-full h-0"></div>
                <div className="border-t border-outline-variant/10 w-full h-0"></div>
                <div className="border-t border-outline-variant/10 w-full h-0"></div>
                <div className="border-t border-outline-variant/10 w-full h-0"></div>
              </div>

              {[
                { label: "Dec", value: 45, height: "h-[45%]" },
                { label: "Jan", value: 60, height: "h-[60%]" },
                { label: "Feb", value: 55, height: "h-[55%]" },
                { label: "Mar", value: 80, height: "h-[80%]" },
                { label: "Apr", value: 75, height: "h-[75%]" },
                { label: "May (Current)", value: 95, height: "h-[95%]", active: true }
              ].map((bar) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 group z-10">
                  <div className="w-full relative flex justify-center">
                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-2 bg-primary text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-semibold">
                      {bar.value}%
                    </div>
                    {/* Bar */}
                    <div className={`w-8 sm:w-12 rounded-t-lg transition-all duration-500 cursor-pointer ${
                      bar.active 
                        ? "bg-secondary shadow-lg shadow-secondary/20" 
                        : "bg-primary-fixed hover:bg-secondary/70"
                    } ${bar.height}`} />
                  </div>
                  <span className={`text-[10px] sm:text-xs font-semibold ${bar.active ? "text-secondary font-bold" : "text-on-surface-variant"}`}>
                    {bar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Quick Operations panel */}
        <Card className="flex flex-col gap-6">
          <h3 className="font-headline-sm text-lg font-bold text-primary flex items-center gap-2 border-b border-outline-variant/20 pb-4">
            <span className="material-symbols-outlined text-secondary">bolt</span>
            Quick Actions
          </h3>
          <div className="flex flex-col gap-3.5">
            <Button className="w-full flex items-center justify-center gap-2 py-3.5">
              <span className="material-symbols-outlined text-xl">add_box</span>
              Add New Tenant
            </Button>
            <Button variant="secondary" className="w-full flex items-center justify-center gap-2 py-3.5">
              <span className="material-symbols-outlined text-xl">send_to_mobile</span>
              Send WhatsApp Reminder
            </Button>
            <button className="w-full flex items-center gap-3 px-4 py-3.5 border border-outline-variant/50 rounded-xl hover:bg-surface-container transition-colors text-left text-body-sm font-semibold text-primary">
              <span className="material-symbols-outlined text-secondary">receipt_long</span>
              <div>
                <p className="font-bold text-sm">Issue Manual Receipt</p>
                <p className="text-[10px] text-on-surface-variant font-normal">Reconcile cash/cheque collection</p>
              </div>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3.5 border border-outline-variant/50 rounded-xl hover:bg-surface-container transition-colors text-left text-body-sm font-semibold text-primary">
              <span className="material-symbols-outlined text-secondary">gavel</span>
              <div>
                <p className="font-bold text-sm">Generate Court Notice</p>
                <p className="text-[10px] text-on-surface-variant font-normal">Standardized legal rent increment/notice</p>
              </div>
            </button>
          </div>
        </Card>
      </div>

      {/* Bottom Grid: Recent Transactions & Repairs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Transactions Table Card */}
        <Card className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
            <h3 className="font-headline-sm text-lg font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">receipt_long</span>
              Recent Transactions
            </h3>
            <span className="text-xs font-semibold text-secondary hover:underline cursor-pointer">View All</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th className="font-label-sm text-xs text-on-surface-variant pb-3 uppercase">Tenant & Unit</th>
                  <th className="font-label-sm text-xs text-on-surface-variant pb-3 uppercase hidden sm:table-cell">Method</th>
                  <th className="font-label-sm text-xs text-on-surface-variant pb-3 uppercase">Amount</th>
                  <th className="font-label-sm text-xs text-on-surface-variant pb-3 uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-surface/50 transition-colors">
                    <td className="py-3">
                      <p className="font-body-md font-semibold text-primary text-sm">{tx.tenant}</p>
                      <p className="text-xs text-on-surface-variant">{tx.unit}</p>
                    </td>
                    <td className="py-3 hidden sm:table-cell">
                      <p className="text-xs font-semibold text-primary flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs text-secondary">check_circle</span>
                        {tx.method}
                      </p>
                      <p className="text-[10px] text-on-surface-variant">{tx.date}</p>
                    </td>
                    <td className="py-3 font-semibold text-primary text-sm">{tx.amount}</td>
                    <td className="py-3">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        tx.status === "Verified"
                          ? "bg-secondary-container/20 text-secondary"
                          : "bg-tertiary-fixed/30 text-on-tertiary-container"
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Maintenance Logs Card */}
        <Card className="flex flex-col gap-6">
          <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
            <h3 className="font-headline-sm text-lg font-bold text-primary flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">handyman</span>
              Maintenance Requests
            </h3>
            <span className="text-xs font-semibold text-secondary hover:underline cursor-pointer">View Tickets</span>
          </div>

          <div className="flex flex-col gap-4">
            {maintenanceRequests.map((req) => (
              <div key={req.id} className="p-4 border border-outline-variant/30 rounded-2xl flex flex-col gap-3 hover:bg-surface-container-low transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-body-md font-bold text-primary text-sm">{req.title}</h4>
                    <p className="text-xs text-on-surface-variant">{req.property}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    req.priority === "High" 
                      ? "bg-error-container/20 text-error" 
                      : "bg-surface-container-highest text-primary"
                  }`}>
                    {req.priority}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-on-surface-variant">
                  <span className="flex items-center gap-1 font-semibold">
                    <span className="w-1.5 h-1.5 bg-secondary rounded-full"></span>
                    {req.status}
                  </span>
                  <span>Logged: {req.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
