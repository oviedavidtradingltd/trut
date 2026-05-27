"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const navItems = [
  { href: "/dashboard", icon: "dashboard", label: "Overview" },
  { href: "/properties", icon: "domain", label: "Properties" },
  { href: "/tenants", icon: "people", label: "Tenants" },
  { href: "/payments", icon: "payments", label: "Payments" },
  { href: "/reports", icon: "analytics", label: "Reports" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [darkMode, setDarkMode] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const currentPage =
    navItems.find((n) => n.href === pathname)?.label ??
    (pathname === "/settings" ? "Settings" : "Dashboard");

  return (
    <div className={`flex min-h-screen bg-surface-container-low pb-16 md:pb-0 ${darkMode ? "dark" : ""}`}>

      {/* ── Sidebar Desktop ─────────────────────────────── */}
      <aside className="w-64 bg-white border-r border-outline-variant/20 hidden md:flex flex-col fixed h-full z-20 shadow-sm">

        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-outline-variant/15">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center group-hover:scale-105 transition-all shadow-sm">
              <span className="material-symbols-outlined text-secondary-fixed text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                security
              </span>
            </div>
            <span className="font-poppins font-bold text-primary text-base tracking-tight">TrustLedger</span>
          </Link>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50 mb-3">
            Main Menu
          </p>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-premium relative group ${
                  isActive
                    ? "bg-primary/8 text-primary"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-primary/8 rounded-xl"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
                <span
                  className={`material-symbols-outlined text-xl relative z-10 ${isActive ? "text-primary" : "text-on-surface-variant group-hover:text-primary"}`}
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {item.icon}
                </span>
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-secondary rounded-r-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-outline-variant/15 p-3 space-y-1">
          <Link
            href="/settings"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-premium ${
              pathname === "/settings"
                ? "bg-primary/8 text-primary"
                : "text-on-surface-variant hover:bg-surface-container hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined text-xl" style={pathname === "/settings" ? { fontVariationSettings: "'FILL' 1" } : {}}>settings</span>
            Settings
          </Link>

          {/* User Profile */}
          <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-surface-container transition-colors cursor-pointer mt-2 border-t border-outline-variant/10 pt-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-sm font-bold shadow-sm shrink-0">
              J
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-primary truncate">John Doe</p>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse-dot" />
                <p className="text-xs text-on-surface-variant truncate">Pro Plan</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant/50 text-sm">more_vert</span>
          </div>
        </div>
      </aside>

      {/* ── Main Content ─────────────────────────────────── */}
      <div className="flex-1 flex flex-col md:ml-64">

        {/* Top Header */}
        <header className="h-16 bg-white border-b border-outline-variant/15 flex items-center justify-between px-4 md:px-6 sticky top-0 z-10 shadow-sm">

          {/* Mobile Logo */}
          <div className="md:hidden flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary-fixed text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            </div>
            <span className="font-bold text-primary text-base">TrustLedger</span>
          </div>

          {/* Desktop page title */}
          <h2 className="hidden md:block text-base font-semibold text-primary">{currentPage}</h2>

          {/* Right Controls */}
          <div className="flex items-center gap-2">

            {/* Search Bar */}
            <div className="relative">
              <AnimatePresence>
                {searchOpen && (
                  <motion.input
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    autoFocus
                    type="text"
                    placeholder="Search tenants, units…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onBlur={() => { setSearchOpen(false); setSearchQuery(""); }}
                    className="pr-3 pl-9 py-2 bg-surface-container-low border border-outline-variant/30 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-secondary/25 focus:border-secondary text-on-surface"
                  />
                )}
              </AnimatePresence>
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className={`absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-surface-container transition-colors ${searchOpen ? "text-primary" : "text-on-surface-variant"}`}
              >
                <span className="material-symbols-outlined text-xl">search</span>
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant hover:text-primary"
              aria-label="Toggle dark mode"
            >
              <span className="material-symbols-outlined text-xl" style={darkMode ? { fontVariationSettings: "'FILL' 1" } : {}}>
                {darkMode ? "light_mode" : "dark_mode"}
              </span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant hover:text-primary relative"
              >
                <span className="material-symbols-outlined text-xl">notifications</span>
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border-2 border-white" />
              </button>

              {/* Notification Panel */}
              <AnimatePresence>
                {notifOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute right-0 top-full mt-2 w-80 bg-white border border-outline-variant/20 rounded-2xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-outline-variant/15 flex items-center justify-between">
                        <h4 className="font-semibold text-primary text-sm">Notifications</h4>
                        <span className="text-xs text-secondary font-medium cursor-pointer hover:underline">Mark all read</span>
                      </div>
                      <div className="divide-y divide-outline-variant/10 max-h-80 overflow-y-auto">
                        {[
                          { icon: "payments", text: "Chinedu Okafor paid ₦250,000", sub: "Just now", dot: true, color: "text-secondary" },
                          { icon: "send_to_mobile", text: "WhatsApp reminder sent to 3 tenants", sub: "10 mins ago", dot: false, color: "text-primary" },
                          { icon: "warning", text: "Kofi Mensah is 5 days overdue", sub: "1 hour ago", dot: false, color: "text-error" },
                        ].map((n, i) => (
                          <div key={i} className="flex items-start gap-3 p-4 hover:bg-surface-container-low transition-colors cursor-pointer">
                            <div className={`w-8 h-8 rounded-xl bg-surface-container-low flex items-center justify-center shrink-0 ${n.color}`}>
                              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>{n.icon}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-primary">{n.text}</p>
                              <p className="text-[10px] text-on-surface-variant mt-0.5">{n.sub}</p>
                            </div>
                            {n.dot && <span className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1" />}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-xs font-bold cursor-pointer shadow-sm hover:shadow-md transition-all hover:scale-105">
              J
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* ── Mobile Bottom Nav ────────────────────────────── */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 glass border-t border-outline-variant/15 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] h-16 flex justify-around items-center px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-4 py-1 rounded-xl transition-premium relative ${
                isActive ? "text-secondary" : "text-on-surface-variant"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-pill"
                  className="absolute inset-0 bg-secondary/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              )}
              <span
                className="material-symbols-outlined text-xl relative z-10"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span className="text-[9px] font-semibold relative z-10">{item.label}</span>
            </Link>
          );
        })}

        {/* Settings in mobile nav */}
        <Link
          href="/settings"
          className={`flex flex-col items-center justify-center gap-0.5 px-4 py-1 rounded-xl transition-premium relative ${
            pathname === "/settings" ? "text-secondary" : "text-on-surface-variant"
          }`}
        >
          {pathname === "/settings" && (
            <motion.div
              layoutId="mobile-nav-pill"
              className="absolute inset-0 bg-secondary/10 rounded-xl"
              transition={{ type: "spring", stiffness: 500, damping: 35 }}
            />
          )}
          <span className="material-symbols-outlined text-xl relative z-10" style={pathname === "/settings" ? { fontVariationSettings: "'FILL' 1" } : {}}>
            settings
          </span>
          <span className="text-[9px] font-semibold relative z-10">Settings</span>
        </Link>
      </nav>
    </div>
  );
}
