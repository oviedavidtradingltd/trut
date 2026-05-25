"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

type OnboardingStep = 1 | 2 | 3;

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<OnboardingStep>(1);

  // Form State
  const [propertyName, setPropertyName] = useState("");
  const [location, setLocation] = useState("");
  const [currency, setCurrency] = useState("NGN");
  const [propertyType, setPropertyType] = useState("residential");

  const [unitNumber, setUnitNumber] = useState("");
  const [rentAmount, setRentAmount] = useState("");
  const [rentCycle, setRentCycle] = useState("monthly");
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
    setStep((prev) => (prev + 1) as OnboardingStep);
  };

  const prevStep = () => {
    setErrors({});
    setStep((prev) => (prev - 1) as OnboardingStep);
  };

  const handleFinish = () => {
    // Save onboarding mock data or just push to dashboard
    router.push("/dashboard");
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.4 }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4 }
    })
  };

  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col justify-between py-12 px-4 sm:px-6 lg:px-8">
      {/* Header / Top Progress */}
      <div className="max-w-2xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            <span className="font-headline-md font-bold tracking-tight text-primary">TrustLedger</span>
          </div>
          <span className="font-label-sm text-on-surface-variant font-medium">Step {step} of 3</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-surface-container-highest h-2 rounded-full mb-12 overflow-hidden flex">
          <div
            className="bg-secondary h-full transition-all duration-500 rounded-full"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Form Area */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-2xl mx-auto w-full">
          <Card className="shadow-xl bg-white border border-outline-variant/20 p-8 sm:p-10 relative overflow-hidden">
            
            {/* Step 1: Portfolio Setup */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-headline-lg text-2xl font-bold text-primary mb-2">Configure Your Property Portfolio</h2>
                  <p className="text-body-md text-on-surface-variant">Let’s define the base profile of your real estate holdings.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Portfolio / Estate Name"
                    placeholder="e.g. Greenwood Apartments"
                    value={propertyName}
                    onChange={(e) => {
                      setPropertyName(e.target.value);
                      if (errors.propertyName) delete errors.propertyName;
                    }}
                    error={errors.propertyName}
                    required
                  />

                  <Input
                    label="City, Country"
                    placeholder="e.g. Victoria Island, Lagos"
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      if (errors.location) delete errors.location;
                    }}
                    error={errors.location}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">Currency</label>
                    <select
                      className="w-full px-4 py-3 bg-white border border-outline-variant/50 rounded-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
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
                    <label className="font-label-sm text-label-sm text-on-surface-variant">Property Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPropertyType("residential")}
                        className={`py-3 rounded-lg border text-center font-label-md text-sm transition-all ${
                          propertyType === "residential"
                            ? "bg-secondary-container/20 border-secondary text-secondary font-bold"
                            : "border-outline-variant/50 hover:bg-surface text-on-surface-variant"
                        }`}
                      >
                        Residential
                      </button>
                      <button
                        type="button"
                        onClick={() => setPropertyType("commercial")}
                        className={`py-3 rounded-lg border text-center font-label-md text-sm transition-all ${
                          propertyType === "commercial"
                            ? "bg-secondary-container/20 border-secondary text-secondary font-bold"
                            : "border-outline-variant/50 hover:bg-surface text-on-surface-variant"
                        }`}
                      >
                        Commercial
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <Button onClick={nextStep}>
                    Next: Add First Tenant <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Add first Unit & Tenant */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-headline-lg text-2xl font-bold text-primary mb-2">Create Your First Rental Unit</h2>
                  <p className="text-body-md text-on-surface-variant">Input a unit and associate a tenant to send automated WhatsApp reminders.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Unit Name / No."
                    placeholder="e.g. Apartment 4B"
                    value={unitNumber}
                    onChange={(e) => {
                      setUnitNumber(e.target.value);
                      if (errors.unitNumber) delete errors.unitNumber;
                    }}
                    error={errors.unitNumber}
                    required
                  />

                  <Input
                    label="Rent Amount (Monthly)"
                    type="number"
                    placeholder="e.g. 150000"
                    value={rentAmount}
                    onChange={(e) => {
                      setRentAmount(e.target.value);
                      if (errors.rentAmount) delete errors.rentAmount;
                    }}
                    error={errors.rentAmount}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Tenant Name"
                    placeholder="e.g. Chukwuma Obi"
                    value={tenantName}
                    onChange={(e) => {
                      setTenantName(e.target.value);
                      if (errors.tenantName) delete errors.tenantName;
                    }}
                    error={errors.tenantName}
                    required
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-sm text-label-sm text-on-surface-variant">
                      Tenant Phone (For WhatsApp Reminders)
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 08031234567"
                      className={`
                        w-full px-4 py-3 bg-white border rounded-md font-body-md text-on-surface
                        focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary
                        transition-all duration-200
                        ${errors.tenantPhone ? 'border-error ring-error/20' : 'border-outline-variant/50'}
                      `}
                      value={tenantPhone}
                      onChange={(e) => {
                        setTenantPhone(e.target.value);
                        if (errors.tenantPhone) delete errors.tenantPhone;
                      }}
                      required
                    />
                    {errors.tenantPhone && <span className="text-xs text-error mt-1">{errors.tenantPhone}</span>}
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <Button variant="secondary" onClick={prevStep}>
                    <span className="material-symbols-outlined mr-1 text-sm">arrow_back</span> Back
                  </Button>
                  <Button onClick={nextStep}>
                    Next: Connect Payment <span className="material-symbols-outlined ml-1 text-sm">arrow_forward</span>
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Connect Collection Method */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-headline-lg text-2xl font-bold text-primary mb-2">Connect Rent Collection Method</h2>
                  <p className="text-body-md text-on-surface-variant">Choose how you want to collect and reconcile payments.</p>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Option 1: Direct Bank Matching */}
                  <div
                    onClick={() => setPaymentMethod("bank")}
                    className={`p-5 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all ${
                      paymentMethod === "bank"
                        ? "border-secondary bg-secondary-container/10"
                        : "border-outline-variant/30 hover:border-outline-variant/60 bg-white"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      paymentMethod === "bank" ? "border-secondary text-secondary" : "border-outline-variant"
                    }`}>
                      {paymentMethod === "bank" && <div className="w-3 h-3 bg-secondary rounded-full" />}
                    </div>
                    <div>
                      <h4 className="font-headline-sm text-base text-primary font-bold mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary">account_balance</span>
                        Direct Bank Reconciliations (Recommended)
                      </h4>
                      <p className="text-on-surface-variant text-body-sm leading-normal">
                        Tenants pay into unique virtual bank accounts. Payments are instantly matched and WhatsApp receipts are sent.
                      </p>
                    </div>
                  </div>

                  {/* Option 2: Mobile Money (M-Pesa, etc.) */}
                  <div
                    onClick={() => setPaymentMethod("momo")}
                    className={`p-5 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all ${
                      paymentMethod === "momo"
                        ? "border-secondary bg-secondary-container/10"
                        : "border-outline-variant/30 hover:border-outline-variant/60 bg-white"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      paymentMethod === "momo" ? "border-secondary text-secondary" : "border-outline-variant"
                    }`}>
                      {paymentMethod === "momo" && <div className="w-3 h-3 bg-secondary rounded-full" />}
                    </div>
                    <div>
                      <h4 className="font-headline-sm text-base text-primary font-bold mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary">phone_iphone</span>
                        Mobile Money / USSD Integration
                      </h4>
                      <p className="text-on-surface-variant text-body-sm leading-normal">
                        Perfect for Kenya and offline tenants. Seamless M-Pesa STK push and *384*404# USSD payments.
                      </p>
                    </div>
                  </div>

                  {/* Option 3: Manual Reconciliations */}
                  <div
                    onClick={() => setPaymentMethod("manual")}
                    className={`p-5 rounded-2xl border-2 flex items-start gap-4 cursor-pointer transition-all ${
                      paymentMethod === "manual"
                        ? "border-secondary bg-secondary-container/10"
                        : "border-outline-variant/30 hover:border-outline-variant/60 bg-white"
                    }`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      paymentMethod === "manual" ? "border-secondary text-secondary" : "border-outline-variant"
                    }`}>
                      {paymentMethod === "manual" && <div className="w-3 h-3 bg-secondary rounded-full" />}
                    </div>
                    <div>
                      <h4 className="font-headline-sm text-base text-primary font-bold mb-1 flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary">payments</span>
                        Manual Cash / Manual Logging
                      </h4>
                      <p className="text-on-surface-variant text-body-sm leading-normal">
                        Record cash, checks, or direct transfers manually. Still sends beautiful WhatsApp receipts to tenants!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <Button variant="secondary" onClick={prevStep}>
                    <span className="material-symbols-outlined mr-1 text-sm">arrow_back</span> Back
                  </Button>
                  <Button onClick={handleFinish}>
                    Finish & Launch Dashboard <span className="material-symbols-outlined ml-1 text-sm">rocket_launch</span>
                  </Button>
                </div>
              </motion.div>
            )}

          </Card>
        </div>
      </div>

      {/* Footer / Copyright */}
      <div className="max-w-2xl mx-auto w-full text-center text-xs text-on-surface-variant/40 mt-8">
        © {new Date().getFullYear()} TrustLedger Inc. All rights reserved.
      </div>
    </div>
  );
}
