"use client";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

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
  const [paystackKey, setPaystackKey] = useState("pk_live_********************************");
  const [mpesaTill, setMpesaTill] = useState("542910");
  const [payoutBank, setPayoutBank] = useState("Access Bank PLC");
  const [accountNumber, setAccountNumber] = useState("0049102481");

  const handleSave = (tabName: string) => {
    setSuccessMessage(`${tabName} updated successfully!`);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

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

      {/* Header */}
      <div>
        <h1 className="font-headline-lg text-2xl md:text-3xl font-bold text-primary">System Settings</h1>
        <p className="text-body-md text-on-surface-variant">Configure your profile, payment gateways, and WhatsApp collection reminders.</p>
      </div>

      {/* Tabs and Content Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Navigation Sidebar */}
        <div className="flex flex-col gap-2 bg-white p-4 rounded-3xl border border-outline-variant/20 shadow-sm h-max">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-sm transition-all text-left ${
              activeTab === "profile"
                ? "bg-primary text-white font-bold"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            }`}
          >
            <span className="material-symbols-outlined">person</span>
            Profile Settings
          </button>
          <button
            onClick={() => setActiveTab("whatsapp")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-sm transition-all text-left ${
              activeTab === "whatsapp"
                ? "bg-primary text-white font-bold"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            }`}
          >
            <span className="material-symbols-outlined">chat</span>
            WhatsApp Reminders
          </button>
          <button
            onClick={() => setActiveTab("payouts")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-label-md text-sm transition-all text-left ${
              activeTab === "payouts"
                ? "bg-primary text-white font-bold"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            }`}
          >
            <span className="material-symbols-outlined">account_balance</span>
            Payment Gateways
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <Card className="bg-white border border-outline-variant/20 p-6 sm:p-8">
            
            {/* Tab 1: Profile Settings */}
            {activeTab === "profile" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h3 className="font-headline-sm text-lg font-bold text-primary border-b border-outline-variant/20 pb-3 mb-2">
                    Profile Information
                  </h3>
                  <p className="text-xs text-on-surface-variant">Update your landlord account personal and business details.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                  <Input
                    label="Company Name (Optional)"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <Input
                    label="Mobile Number (Landlord Control)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="flex justify-end pt-4 border-t border-outline-variant/20 mt-4">
                  <Button onClick={() => handleSave("Profile settings")}>
                    Save Changes
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Tab 2: WhatsApp Settings */}
            {activeTab === "whatsapp" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h3 className="font-headline-sm text-lg font-bold text-primary border-b border-outline-variant/20 pb-3 mb-2">
                    WhatsApp Automation Settings
                  </h3>
                  <p className="text-xs text-on-surface-variant">Configure standard templates and reminder intervals sent to your tenants.</p>
                </div>

                <div className="flex flex-col gap-5">
                  {/* Toggle Reminders */}
                  <div className="flex items-center justify-between p-4 border border-outline-variant/30 rounded-2xl bg-surface-container-lowest">
                    <div>
                      <p className="font-body-md font-bold text-primary text-sm">Automated WhatsApp Reminders</p>
                      <p className="text-xs text-on-surface-variant mt-0.5">Send a message to overdue tenants automatically.</p>
                    </div>
                    <button
                      onClick={() => setAutoReminder(!autoReminder)}
                      className={`w-12 h-6 rounded-full transition-all relative p-1 flex items-center ${
                        autoReminder ? "bg-secondary" : "bg-outline-variant"
                      }`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full transition-all ${
                        autoReminder ? "translate-x-6" : "translate-x-0"
                      }`} />
                    </button>
                  </div>

                  {/* Grace Period */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">
                      Reminder Grace Period (Days after Rent Due)
                    </label>
                    <select
                      className="w-full px-4 py-3 bg-white border border-outline-variant/50 rounded-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                      value={gracePeriod}
                      onChange={(e) => setGracePeriod(e.target.value)}
                    >
                      <option value="1">1 Day After Due Date</option>
                      <option value="3">3 Days After Due Date</option>
                      <option value="5">5 Days After Due Date</option>
                      <option value="7">7 Days After Due Date</option>
                    </select>
                  </div>

                  {/* Message Template */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">
                      Custom Message Template
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 bg-white border border-outline-variant/50 rounded-xl font-body-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all leading-relaxed"
                      value={reminderTemplate}
                      onChange={(e) => setReminderTemplate(e.target.value)}
                    />
                    <span className="text-[10px] text-on-surface-variant/70 leading-normal">
                      Dynamic tags: <span className="font-mono bg-surface px-1.5 py-0.5 rounded font-semibold text-primary">{`{tenant_name}`}</span>, <span className="font-mono bg-surface px-1.5 py-0.5 rounded font-semibold text-primary">{`{amount}`}</span>, <span className="font-mono bg-surface px-1.5 py-0.5 rounded font-semibold text-primary">{`{unit_name}`}</span>, <span className="font-mono bg-surface px-1.5 py-0.5 rounded font-semibold text-primary">{`{due_date}`}</span>.
                    </span>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-outline-variant/20 mt-2">
                  <Button onClick={() => handleSave("WhatsApp rules")}>
                    Save Rules
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Payment Gateways */}
            {activeTab === "payouts" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h3 className="font-headline-sm text-lg font-bold text-primary border-b border-outline-variant/20 pb-3 mb-2">
                    Payment Gateway Integrations
                  </h3>
                  <p className="text-xs text-on-surface-variant">Configure APIs for instant bank transfer matches and mobile money checkouts.</p>
                </div>

                <div className="flex flex-col gap-5">
                  {/* Paystack Key */}
                  <Input
                    label="Paystack Live Secret Key (Nigeria / West Africa)"
                    type="password"
                    value={paystackKey}
                    onChange={(e) => setPaystackKey(e.target.value)}
                  />

                  {/* M-Pesa Till */}
                  <Input
                    label="LNM / M-Pesa Buy Goods Till Number (Kenya / East Africa)"
                    value={mpesaTill}
                    onChange={(e) => setMpesaTill(e.target.value)}
                  />

                  {/* Bank Account */}
                  <div className="border-t border-outline-variant/20 pt-5 mt-2">
                    <h4 className="font-headline-sm text-sm font-bold text-primary mb-4 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-secondary">payout</span>
                      Landlord Bank Payout Details
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="font-label-sm text-label-sm text-on-surface-variant">Payout Bank</label>
                        <select
                          className="w-full px-4 py-3 bg-white border border-outline-variant/50 rounded-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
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
                </div>

                <div className="flex justify-end pt-4 border-t border-outline-variant/20 mt-4">
                  <Button onClick={() => handleSave("Integrations & payouts")}>
                    Save Integration
                  </Button>
                </div>
              </motion.div>
            )}

          </Card>
        </div>
      </div>
    </div>
  );
}
