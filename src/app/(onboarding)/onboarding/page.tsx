"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type OnboardingStep = 1 | 2 | 3;

const stepInfo = [
  { title: "Portfolio", icon: "domain_add" },
  { title: "Tenant", icon: "person_add" },
  { title: "Payment", icon: "payments" },
];

/* ─── Confetti Component ──────────────────────────────────────── */
function Confetti() {
  const particles = Array.from({ length: 40 });
  const colors = ["#006c49", "#4edea3", "#d4a017", "#6ffbbe", "#003527", "#ff9939"];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 0.8;
        const duration = 1.5 + Math.random() * 1.5;
        const size = 4 + Math.random() * 8;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const rotation = Math.random() * 720;

        return (
          <motion.div
            key={i}
            initial={{ y: -20, x: `${left}vw`, opacity: 1, rotate: 0, scale: 1 }}
            animate={{ y: "110vh", opacity: 0, rotate: rotation, scale: 0.5 }}
            transition={{ duration, delay, ease: "easeIn" }}
            style={{
              position: "absolute",
              left: 0,
              width: size,
              height: size * (0.6 + Math.random() * 0.6),
              backgroundColor: color,
              borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            }}
          />
        );
      })}
    </div>
  );
}

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<OnboardingStep>(1);
  const [direction, setDirection] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);

  // Form State
  const [propertyName, setPropertyName] = useState("");
  const [location, setLocation] = useState("");
  const [currency, setCurrency] = useState("NGN");
  const [propertyType, setPropertyType] = useState("residential");

  const [unitNumber, setUnitNumber] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [tenantName, setTenantName] = useState("");
  const [tenantPhone, setTenantPhone] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const nextStep = () => {
    const newErrors: { [key: string]: string } = {};
    if (step === 1) {
      if (!propertyName) newErrors.propertyName = "Property portfolio name is required";
      if (!location) newErrors.location = "Location is required";
    } else if (step === 2) {
      if (!unitNumber) newErrors.unitNumber = "Unit number/name is required";
      if (!rentAmount) newErrors.rentAmount = "Rent amount is required";
      if (!tenantName) newErrors.tenantName = "Tenant name is required";
      if (!tenantPhone) newErrors.tenantPhone = "Tenant phone number is required";
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setDirection(1);
    setStep((prev) => (prev + 1) as OnboardingStep);
  };

  const prevStep = () => {
    setErrors({});
    setDirection(-1);
    setStep((prev) => (prev - 1) as OnboardingStep);
  };

  const handleFinish = () => {
    setShowConfetti(true);
    setTimeout(() => router.push("/dashboard"), 2000);
  };

  const slideVariants = {
    enter: (d: number) => ({
      x: d > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
    exit: (d: number) => ({
      x: d < 0 ? 80 : -80,
      opacity: 0,
      scale: 0.98,
      transition: { duration: 0.35 },
    }),
  };

  const motivations = [
    "",
    "Almost there! Just 2 more steps. 🚀",
    "Just one step left to your dashboard! ⚡",
    "You're ready to launch! 🎉",
  ];

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col justify-between py-8 px-4 sm:px-6 lg:px-8">
      {showConfetti && <Confetti />}

      {/* ── Header ─────────────────────────────────────── */}
      <div className="max-w-2xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary-fixed text-base" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            </div>
            <span className="font-poppins font-bold text-lg text-primary tracking-tight">TrustLedger</span>
          </div>
          <span className="text-xs text-on-surface-variant font-medium bg-surface-container-low px-3 py-1.5 rounded-full border border-outline-variant/20">
            Step {step} of 3
          </span>
        </div>

        {/* Step Dots + Progress Bar */}
        <div className="flex items-center gap-3 mb-4">
          {stepInfo.map((s, i) => {
            const stepNum = i + 1;
            const isActive = stepNum === step;
            const isDone = stepNum < step;
            return (
              <div key={i} className="flex items-center gap-3 flex-1">
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                    backgroundColor: isActive ? "#006c49" : isDone ? "#006c49" : "#e1e3e4",
                  }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                >
                  {isDone ? (
                    <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                  ) : (
                    <span className={`material-symbols-outlined text-sm ${isActive ? "text-white" : "text-on-surface-variant"}`}>
                      {s.icon}
                    </span>
                  )}
                </motion.div>
                {i < 2 && (
                  <div className="flex-1 h-0.5 rounded-full overflow-hidden bg-outline-variant/20">
                    <motion.div
                      className="h-full bg-secondary rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: isDone ? "100%" : "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Motivation text */}
        <AnimatePresence mode="wait">
          <motion.p
            key={step}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            className="text-xs text-secondary font-medium text-center mb-8"
          >
            {motivations[step]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* ── Form Area ──────────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-2xl mx-auto w-full">
          <Card className="shadow-xl bg-white border border-outline-variant/15 p-7 sm:p-10 relative overflow-hidden">

            <AnimatePresence mode="wait" custom={direction}>

              {/* Step 1: Portfolio */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-primary font-poppins mb-2">Configure Your Property Portfolio</h2>
                    <p className="text-sm text-on-surface-variant">Let's define the base profile of your real estate holdings.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Portfolio / Estate Name"
                      placeholder="e.g. Greenwood Apartments"
                      value={propertyName}
                      onChange={(e) => { setPropertyName(e.target.value); if (errors.propertyName) delete errors.propertyName; }}
                      error={errors.propertyName}
                      success={propertyName.length > 2}
                      required
                    />
                    <Input
                      label="City, Country"
                      placeholder="e.g. Victoria Island, Lagos"
                      value={location}
                      onChange={(e) => { setLocation(e.target.value); if (errors.location) delete errors.location; }}
                      error={errors.location}
                      success={location.length > 3}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Currency</label>
                      <select
                        className="w-full px-4 py-3 bg-white border-2 border-outline-variant/50 rounded-xl text-sm text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all cursor-pointer"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      >
                        <option value="NGN">🇳🇬 Nigerian Naira (₦)</option>
                        <option value="KES">🇰🇪 Kenyan Shilling (KSh)</option>
                        <option value="GHS">🇬🇭 Ghanaian Cedi (GH₵)</option>
                        <option value="USD">🇺🇸 US Dollar ($)</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Property Type</label>
                      <div className="grid grid-cols-2 gap-2">
                        {["residential", "commercial"].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setPropertyType(type)}
                            className={`py-3 rounded-xl border-2 text-center text-sm font-semibold transition-premium capitalize ${
                              propertyType === type
                                ? "bg-secondary/8 border-secondary text-secondary"
                                : "border-outline-variant/40 hover:bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-4">
                    <Button onClick={nextStep} shimmer>
                      Next: Add First Tenant
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Unit & Tenant */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-primary font-poppins mb-2">Create Your First Rental Unit</h2>
                    <p className="text-sm text-on-surface-variant">Input a unit and associate a tenant to send automated WhatsApp reminders.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Unit Name / No."
                      placeholder="e.g. Apartment 4B"
                      value={unitNumber}
                      onChange={(e) => { setUnitNumber(e.target.value); if (errors.unitNumber) delete errors.unitNumber; }}
                      error={errors.unitNumber}
                      success={unitNumber.length > 1}
                      required
                    />
                    <Input
                      label="Rent Amount (Monthly)"
                      type="number"
                      placeholder="e.g. 150000"
                      value={rentAmount}
                      onChange={(e) => { setRentAmount(e.target.value); if (errors.rentAmount) delete errors.rentAmount; }}
                      error={errors.rentAmount}
                      success={!!rentAmount && Number(rentAmount) > 0}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Tenant Name"
                      placeholder="e.g. Chukwuma Obi"
                      value={tenantName}
                      onChange={(e) => { setTenantName(e.target.value); if (errors.tenantName) delete errors.tenantName; }}
                      error={errors.tenantName}
                      success={tenantName.length > 2}
                      required
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                        Tenant Phone <span className="text-error">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. 08031234567"
                        className={`
                          w-full px-4 py-3 bg-white border-2 rounded-xl text-sm text-on-surface
                          focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary
                          transition-all duration-200 placeholder:text-on-surface-variant/40
                          ${errors.tenantPhone ? "border-error bg-error-container/5" : "border-outline-variant/50"}
                        `}
                        value={tenantPhone}
                        onChange={(e) => { setTenantPhone(e.target.value); if (errors.tenantPhone) delete errors.tenantPhone; }}
                        required
                      />
                      {errors.tenantPhone && (
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-error font-medium flex items-center gap-1">
                          <span className="material-symbols-outlined text-xs">error</span>
                          {errors.tenantPhone}
                        </motion.span>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <Button variant="ghost" onClick={prevStep}>
                      <span className="material-symbols-outlined text-sm">arrow_back</span>
                      Back
                    </Button>
                    <Button onClick={nextStep} shimmer>
                      Next: Connect Payment
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Payment Method */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="flex flex-col gap-6"
                >
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold text-primary font-poppins mb-2">Connect Rent Collection Method</h2>
                    <p className="text-sm text-on-surface-variant">Choose how you want to collect and reconcile payments.</p>
                  </div>

                  <div className="flex flex-col gap-3">
                    {[
                      {
                        id: "bank",
                        icon: "account_balance",
                        title: "Direct Bank Reconciliations",
                        recommended: true,
                        desc: "Tenants pay into unique virtual bank accounts. Payments are instantly matched and WhatsApp receipts are sent.",
                      },
                      {
                        id: "momo",
                        icon: "phone_iphone",
                        title: "Mobile Money / USSD",
                        recommended: false,
                        desc: "Perfect for Kenya and offline tenants. Seamless M-Pesa STK push and *384*404# USSD payments.",
                      },
                      {
                        id: "manual",
                        icon: "payments",
                        title: "Manual Cash / Logging",
                        recommended: false,
                        desc: "Record cash, checks, or direct transfers manually. Still sends beautiful WhatsApp receipts to tenants!",
                      },
                    ].map((opt) => (
                      <motion.div
                        key={opt.id}
                        whileHover={{ scale: 1.005 }}
                        whileTap={{ scale: 0.995 }}
                        onClick={() => setPaymentMethod(opt.id)}
                        className={`p-5 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-premium ${
                          paymentMethod === opt.id
                            ? "border-secondary bg-secondary/5 shadow-sm"
                            : "border-outline-variant/25 hover:border-outline-variant/50 bg-white"
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                          paymentMethod === opt.id ? "border-secondary" : "border-outline-variant/50"
                        }`}>
                          <motion.div
                            animate={{ scale: paymentMethod === opt.id ? 1 : 0 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className="w-3 h-3 bg-secondary rounded-full"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-primary text-sm flex items-center gap-2">
                            <span className="material-symbols-outlined text-secondary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>{opt.icon}</span>
                            {opt.title}
                            {opt.recommended && (
                              <span className="text-[9px] bg-secondary/10 text-secondary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Recommended</span>
                            )}
                          </h4>
                          <p className="text-on-surface-variant text-xs leading-relaxed mt-1">{opt.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <Button variant="ghost" onClick={prevStep}>
                      <span className="material-symbols-outlined text-sm">arrow_back</span>
                      Back
                    </Button>
                    <Button onClick={handleFinish} shimmer className="shadow-lg shadow-primary/25">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                      Finish & Launch Dashboard
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-2xl mx-auto w-full text-center text-[10px] text-on-surface-variant/30 mt-8">
        © {new Date().getFullYear()} TrustLedger Inc. All rights reserved.
      </div>
    </div>
  );
}
