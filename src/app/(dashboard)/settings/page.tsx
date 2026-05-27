"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const tabs = [
  { id: "profile" as const, icon: "person", label: "Profile Settings" },
  { id: "whatsapp" as const, icon: "chat", label: "WhatsApp Reminders" },
  { id: "payouts" as const, icon: "account_balance", label: "Payment Gateways" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "whatsapp" | "payouts">("profile");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Profile State
  const [fullName, setFullName] = useState("John Doe");
  const [companyName, setCompanyName] = useState("Greenwood Properties Ltd");
  const [email, setEmail] = useState("john@greenwood.com");
  const [phone, setPhone] = useState("+234 803 123 4567");

  // WhatsApp State
  const [autoReminder, setAutoReminder] = useState(true);
  const [gracePeriod, setGracePeriod] = useState("3");
  const [reminderTemplate, setReminderTemplate] = useState(
    "Hello {tenant_name}, this is a friendly reminder that rent of {amount} for {unit_name} is due on {due_date}. Please pay to your virtual Wema Bank account: 9021482012. Thank you!"
  );

  // Gateways State
  const [paystackKey, setPaystackKey] = useState("");
  const [mpesaTill, setMpesaTill] = useState("542910");
  const [payoutBank, setPayoutBank] = useState("Access Bank PLC");
  const [accountNumber, setAccountNumber] = useState("0049102481");
  const [copiedKey, setCopiedKey] = useState(false);
  const [isLoadingKeys, setIsLoadingKeys] = useState(true);
  const [isSavingKeys, setIsSavingKeys] = useState(false);

  // Load secure keys on mount
  useEffect(() => {
    async function fetchKeys() {
      try {
        const res = await fetch("/api/settings/keys");
        const data = await res.json();
        if (data.success && data.paystackKey) {
          setPaystackKey(data.paystackKey);
        }
      } catch (err) {
        console.error("Failed to load secure keys:", err);
      } finally {
        setIsLoadingKeys(false);
      }
    }
    fetchKeys();
  }, []);

  const handleSave = (tabName: string) => {
    setSuccessMessage(`${tabName} updated successfully!`);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  const handleSaveGateways = async () => {
    setIsSavingKeys(true);
    try {
      const res = await fetch("/api/settings/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paystackKey }),
      });
      const data = await res.json();
      if (data.success) {
        if (data.paystackKey) {
          setPaystackKey(data.paystackKey);
        }
        setSuccessMessage("Integrations & payouts updated successfully!");
        setTimeout(() => setSuccessMessage(null), 4000);
      } else {
        alert(data.error || "Failed to update API keys");
      }
    } catch (err) {
      console.error("Error saving API keys:", err);
      alert("An unexpected error occurred while saving API keys.");
    } finally {
      setIsSavingKeys(false);
    }
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(paystackKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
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
        <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins">System Settings</h1>
        <p className="text-sm text-on-surface-variant mt-0.5">Configure your profile, payment gateways, and WhatsApp collection reminders.</p>
      </div>

      {/* Grid: Sidebar + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Tab Sidebar */}
        <div className="flex flex-col gap-1 bg-white p-3 rounded-2xl border border-outline-variant/20 shadow-card h-max">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-premium text-left ${
                activeTab === tab.id
                  ? "bg-primary text-white shadow-sm"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
              }`}
            >
              <span
                className="material-symbols-outlined text-lg"
                style={activeTab === tab.id ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {tab.icon}
              </span>
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="settings-tab"
                  className="absolute inset-0 bg-primary rounded-xl"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <Card className="bg-white border border-outline-variant/20 shadow-card p-6 sm:p-8">
            <AnimatePresence mode="wait">

              {/* ── Profile Settings ────────────────────────── */}
              {activeTab === "profile" && (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6"
                >
                  {/* Avatar Section */}
                  <div className="flex items-center gap-5 pb-6 border-b border-outline-variant/15">
                    <div className="relative group">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-xl font-bold shadow-lg">
                        JD
                      </div>
                      <button className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity text-white">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary">John Doe</h3>
                      <p className="text-xs text-on-surface-variant">john@greenwood.com</p>
                      <Badge variant="success" className="mt-1.5">Pro Plan</Badge>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-primary text-lg mb-1">Profile Information</h3>
                    <p className="text-xs text-on-surface-variant">Update your personal and business details.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
                    <Input label="Company Name" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <Input label="Mobile Number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  </div>

                  <div className="flex justify-end pt-4 border-t border-outline-variant/15 mt-2">
                    <Button onClick={() => handleSave("Profile settings")} shimmer>
                      Save Changes
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* ── WhatsApp Settings ───────────────────────── */}
              {activeTab === "whatsapp" && (
                <motion.div
                  key="whatsapp"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h3 className="font-semibold text-primary text-lg mb-1">WhatsApp Automation Settings</h3>
                    <p className="text-xs text-on-surface-variant">Configure templates and reminder intervals sent to your tenants.</p>
                  </div>

                  {/* Toggle */}
                  <div className="flex items-center justify-between p-5 border-2 border-outline-variant/20 rounded-2xl bg-surface-container-lowest">
                    <div>
                      <p className="font-semibold text-primary text-sm">Automated WhatsApp Reminders</p>
                      <p className="text-xs text-on-surface-variant mt-0.5">Send a message to overdue tenants automatically.</p>
                    </div>
                    <button
                      onClick={() => setAutoReminder(!autoReminder)}
                      className={`w-12 h-7 rounded-full transition-all duration-300 relative p-0.5 ${
                        autoReminder ? "bg-secondary" : "bg-outline-variant/50"
                      }`}
                    >
                      <motion.div
                        animate={{ x: autoReminder ? 20 : 0 }}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        className="w-6 h-6 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>

                  {/* Grace Period */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                      Reminder Grace Period
                    </label>
                    <select
                      className="w-full px-4 py-3 bg-white border-2 border-outline-variant/50 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all cursor-pointer"
                      value={gracePeriod}
                      onChange={(e) => setGracePeriod(e.target.value)}
                    >
                      <option value="1">1 Day After Due Date</option>
                      <option value="3">3 Days After Due Date</option>
                      <option value="5">5 Days After Due Date</option>
                      <option value="7">7 Days After Due Date</option>
                    </select>
                  </div>

                  {/* Template */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                      Custom Message Template
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 bg-white border-2 border-outline-variant/50 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all leading-relaxed"
                      value={reminderTemplate}
                      onChange={(e) => setReminderTemplate(e.target.value)}
                    />
                    <span className="text-[10px] text-on-surface-variant/60 leading-normal">
                      Dynamic tags:{" "}
                      {["{tenant_name}", "{amount}", "{unit_name}", "{due_date}"].map((tag) => (
                        <span key={tag} className="font-mono bg-surface-container px-1.5 py-0.5 rounded text-primary font-semibold mr-1">
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-outline-variant/15 mt-2">
                    <Button onClick={() => handleSave("WhatsApp rules")} shimmer>Save Rules</Button>
                  </div>
                </motion.div>
              )}

              {/* ── Payment Gateways ────────────────────────── */}
              {activeTab === "payouts" && (
                <motion.div
                  key="payouts"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h3 className="font-semibold text-primary text-lg mb-1">Payment Gateway Integrations</h3>
                    <p className="text-xs text-on-surface-variant">Configure APIs for instant bank transfer matches and mobile money checkouts.</p>
                  </div>

                  {/* Paystack Key with copy */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant flex items-center justify-between">
                      <span>Paystack Secret Key</span>
                      <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 normal-case tracking-normal">
                        <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                        Stored Securely Server-Side
                      </span>
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="password"
                        value={isLoadingKeys ? "Loading secure key..." : paystackKey}
                        disabled={isLoadingKeys}
                        onChange={(e) => setPaystackKey(e.target.value)}
                        className="flex-1 px-4 py-3 bg-white border-2 border-outline-variant/50 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all font-mono disabled:bg-surface-container/50 disabled:text-on-surface-variant/50"
                      />
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={handleCopyKey}
                        disabled={isLoadingKeys}
                        className="shrink-0"
                      >
                        <span className="material-symbols-outlined text-sm">
                          {copiedKey ? "check" : "content_copy"}
                        </span>
                        {copiedKey ? "Copied" : "Copy"}
                      </Button>
                    </div>
                    <p className="text-[10px] text-on-surface-variant/60 mt-0.5 leading-normal">
                      Security Warning: Raw secret keys must never be committed to git or exposed client-side. The key is masked in the browser for your safety.
                    </p>
                  </div>

                  {/* M-Pesa */}
                  <Input
                    label="M-Pesa Buy Goods Till Number"
                    value={mpesaTill}
                    onChange={(e) => setMpesaTill(e.target.value)}
                    hint="For Kenya / East Africa payments"
                  />

                  {/* Payout Details */}
                  <div className="border-t border-outline-variant/15 pt-5 mt-2">
                    <h4 className="font-semibold text-primary text-sm mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>payout</span>
                      Landlord Bank Payout Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Payout Bank</label>
                        <select
                          className="w-full px-4 py-3 bg-white border-2 border-outline-variant/50 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all cursor-pointer"
                          value={payoutBank}
                          onChange={(e) => setPayoutBank(e.target.value)}
                        >
                          <option value="Access Bank PLC">Access Bank PLC</option>
                          <option value="GTBank PLC">Guaranty Trust Bank (GTBank)</option>
                          <option value="Zenith Bank PLC">Zenith Bank PLC</option>
                          <option value="NCBA Bank Kenya">NCBA Bank Kenya</option>
                        </select>
                      </div>
                      <Input
                        label="Bank Account Number"
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-outline-variant/15 mt-4">
                    <Button onClick={handleSaveGateways} shimmer disabled={isSavingKeys || isLoadingKeys}>
                      {isSavingKeys ? "Saving..." : "Save Integration"}
                    </Button>
                  </div>

                  {/* Danger Zone */}
                  <div className="border-t border-error/20 pt-6 mt-4">
                    <h4 className="font-semibold text-error text-sm mb-2 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">warning</span>
                      Danger Zone
                    </h4>
                    <p className="text-xs text-on-surface-variant mb-4">
                      Permanently delete your account and all associated property data. This action cannot be undone.
                    </p>
                    <Button variant="danger" size="sm">
                      <span className="material-symbols-outlined text-sm">delete_forever</span>
                      Delete Account
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
      </div>
    </div>
  );
}
