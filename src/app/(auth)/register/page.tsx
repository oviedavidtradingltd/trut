"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+234");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; phone?: string; password?: string }>({});

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { fullName?: string; email?: string; phone?: string; password?: string } = {};
    if (!fullName) newErrors.fullName = "Full name is required";
    if (!email) newErrors.email = "Email is required";
    if (!phone) newErrors.phone = "Phone number is required";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Mock register and navigate to onboarding
    router.push("/onboarding");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* Left side: Value Prop (Hidden on small screens) */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-primary to-primary-container p-12 text-on-primary flex-col justify-between relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary-fixed/5 rounded-full blur-3xl -translate-x-12 -translate-y-12"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-on-primary-container/10 rounded-full blur-3xl translate-x-12 translate-y-12"></div>
        
        {/* Header */}
        <div className="flex items-center gap-2 relative z-10">
          <span className="material-symbols-outlined text-secondary-fixed text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          <span className="font-headline-md font-bold tracking-tight">TrustLedger</span>
        </div>

        {/* Content Slider Mock */}
        <div className="my-auto relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-secondary-fixed text-xs font-semibold mb-6">
              SETUP IN 10 MINUTES
            </span>
            <h2 className="font-display-lg text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Empower your property, delighted tenants.
            </h2>
            <p className="text-body-lg text-white/80 mb-8">
              TrustLedger is built to adapt to cash flows, mobile money transfers, and legal realities in modern rental markets. Set up your property portfolio and automate everything.
            </p>
          </motion.div>

          {/* Key metrics grid */}
          <div className="grid grid-cols-2 gap-4 mt-8 relative z-10">
            <div className="glass p-4 rounded-xl border border-white/10">
              <p className="text-2xl font-bold text-secondary-fixed">98%</p>
              <p className="text-xs text-white/70 mt-1">Rent Collection Rate</p>
            </div>
            <div className="glass p-4 rounded-xl border border-white/10">
              <p className="text-2xl font-bold text-secondary-fixed">&lt; 3 mins</p>
              <p className="text-xs text-white/70 mt-1">Tenant Onboarding Time</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-xs text-white/50 relative z-10">
          © {new Date().getFullYear()} TrustLedger Inc. All rights reserved.
        </div>
      </div>

      {/* Right side: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 md:p-16 lg:py-16 bg-surface-container-lowest overflow-y-auto">
        <div className="w-full max-w-md my-auto">
          {/* Logo on mobile */}
          <div className="flex items-center gap-2 mb-6 md:hidden">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            <span className="font-headline-md font-bold tracking-tight text-primary">TrustLedger</span>
          </div>

          <div className="mb-6">
            <h1 className="font-headline-lg text-3xl font-bold text-primary mb-2">Create Your Account</h1>
            <p className="text-body-md text-on-surface-variant">Sign up for a 14-day free trial. No credit card required.</p>
          </div>

          <form onSubmit={handleRegister} className="flex flex-col gap-4.5">
            <Input
              label="Full Name"
              type="text"
              placeholder="e.g. John Doe"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
              }}
              error={errors.fullName}
              required
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              error={errors.email}
              required
            />

            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                Phone Number (For WhatsApp Reminders)
              </label>
              <div className="flex gap-2">
                <select
                  className="px-3 py-3 bg-white border border-outline-variant/50 rounded-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  <option value="+234">🇳🇬 +234</option>
                  <option value="+254">🇰🇪 +254</option>
                  <option value="+27">🇿🇦 +27</option>
                  <option value="+233">🇬🇭 +233</option>
                </select>
                <input
                  type="tel"
                  placeholder="803 123 4567"
                  className={`
                    flex-1 px-4 py-3 bg-white border rounded-md font-body-md text-on-surface
                    focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary
                    transition-all duration-200
                    ${errors.phone ? 'border-error ring-error/20' : 'border-outline-variant/50'}
                  `}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  required
                />
              </div>
              {errors.phone && <span className="text-xs text-error mt-1">{errors.phone}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                Password
              </label>
              <input
                type="password"
                placeholder="At least 6 characters"
                className={`
                  w-full px-4 py-3 bg-white border rounded-md font-body-md text-on-surface
                  focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary
                  transition-all duration-200
                  ${errors.password ? 'border-error ring-error/20' : 'border-outline-variant/50'}
                `}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: undefined });
                }}
                required
              />
              {errors.password && <span className="text-xs text-error mt-1">{errors.password}</span>}
            </div>

            <div className="flex items-start gap-2 mt-1">
              <input
                id="terms"
                type="checkbox"
                required
                className="w-4 h-4 rounded mt-1 border-outline-variant text-secondary focus:ring-secondary"
              />
              <label htmlFor="terms" className="font-label-sm text-on-surface-variant select-none text-xs leading-normal">
                By creating an account, you agree to the{" "}
                <Link href="#" className="text-secondary hover:underline">Terms of Service</Link>{" "}
                and{" "}
                <Link href="#" className="text-secondary hover:underline">Privacy Policy</Link>.
              </label>
            </div>

            <Button type="submit" className="w-full mt-2">
              Create Account
            </Button>
          </form>

          {/* Social Logins */}
          <div className="mt-6 text-center">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-outline-variant/30"></div>
              <span className="flex-shrink mx-4 text-xs text-on-surface-variant/60 font-label-sm uppercase">Or sign up with</span>
              <div className="flex-grow border-t border-outline-variant/30"></div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <button className="flex items-center justify-center gap-2 py-2.5 border border-outline-variant/50 rounded-lg bg-white hover:bg-surface transition-colors text-body-sm font-medium text-on-surface">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.136 4.2A5.76 5.76 0 0 1 8.2 12.8a5.76 5.76 0 0 1 5.79-5.8c1.498 0 2.862.57 3.896 1.503l3.07-3.07A9.97 9.97 0 0 0 13.99 2c-5.523 0-10 4.477-10 10s4.477 10 10 10c5.753 0 10-4.04 10-10 0-.67-.06-1.32-.176-1.715H12.24Z"/>
                </svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-2 py-2.5 border border-outline-variant/50 rounded-lg bg-white hover:bg-surface transition-colors text-body-sm font-medium text-on-surface">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
                Facebook
              </button>
            </div>

            <p className="mt-6 text-center text-body-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-secondary hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
