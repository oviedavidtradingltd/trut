"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

/* ── Password Strength ────────────────────────────────────────── */
function getPasswordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  return score; // 0–5
}

const strengthLabels = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];
const strengthColors = ["", "bg-error", "bg-error/70", "bg-accent", "bg-secondary", "bg-secondary"];

function PasswordStrengthMeter({ password }: { password: string }) {
  const strength = getPasswordStrength(password);
  if (!password) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="flex flex-col gap-1.5 mt-1"
    >
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= strength ? strengthColors[strength] : "bg-outline-variant/20"
            }`}
          />
        ))}
      </div>
      <span className={`text-[10px] font-semibold ${
        strength <= 2 ? "text-error" : strength <= 3 ? "text-accent" : "text-secondary"
      }`}>
        {strengthLabels[strength]}
      </span>
    </motion.div>
  );
}

/* ── Live Activity Notifications ─────────────────────────────── */
const liveNotifs = [
  { name: "Chinedu O.", action: "just paid", amount: "₦250,000", flag: "🇳🇬" },
  { name: "Wanjiku K.", action: "sent receipt", amount: "KSh 45,000", flag: "🇰🇪" },
  { name: "Kwame A.", action: "added tenant", amount: "", flag: "🇬🇭" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+234");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; phone?: string; password?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentNotif, setCurrentNotif] = useState(0);

  // Auto-rotate live notifications
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentNotif((prev) => (prev + 1) % liveNotifs.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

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

    setIsSubmitting(true);
    setTimeout(() => {
      router.push("/onboarding");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* ── Left Panel: Social Proof ───────────────────── */}
      <div className="hidden md:flex md:w-[45%] bg-gradient-animated p-10 lg:p-14 text-on-primary flex-col justify-between relative overflow-hidden">
        {/* Texture */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle at 30% 20%, #6ffbbe 0%, transparent 60%), radial-gradient(circle at 70% 80%, #4edea3 0%, transparent 50%)"
          }}
        />

        {/* Logo */}
        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary-fixed text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          </div>
          <span className="font-poppins font-bold text-xl tracking-tight">TrustLedger</span>
        </div>

        {/* Content */}
        <div className="my-auto relative z-10 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-secondary-fixed text-xs font-semibold mb-8">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              SETUP IN 10 MINUTES
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold font-poppins leading-tight mb-6">
              Empower your property,<br />delight your tenants.
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-8">
              TrustLedger is built to adapt to cash flows, mobile money transfers, and legal realities in modern rental markets. Set up your property portfolio and automate everything.
            </p>
          </motion.div>

          {/* Key metrics */}
          <div className="grid grid-cols-2 gap-3 mb-8">
            <div className="bg-white/8 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
              <p className="text-2xl font-bold text-secondary-fixed font-poppins">98%</p>
              <p className="text-[10px] text-white/60 mt-1 font-medium">Rent Collection Rate</p>
            </div>
            <div className="bg-white/8 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
              <p className="text-2xl font-bold text-secondary-fixed font-poppins">&lt; 3 mins</p>
              <p className="text-[10px] text-white/60 mt-1 font-medium">Tenant Onboarding Time</p>
            </div>
          </div>

          {/* Live activity notification */}
          <div className="relative h-14 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentNotif}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/8 backdrop-blur-sm rounded-xl border border-white/10 px-4 py-3 flex items-center gap-3 absolute w-full"
              >
                <div className="w-8 h-8 rounded-full bg-secondary-fixed/20 flex items-center justify-center text-sm shrink-0">
                  {liveNotifs[currentNotif].flag}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white font-medium truncate">
                    <strong>{liveNotifs[currentNotif].name}</strong> {liveNotifs[currentNotif].action}
                    {liveNotifs[currentNotif].amount && ` ${liveNotifs[currentNotif].amount}`}
                  </p>
                  <p className="text-[10px] text-white/40">Just now</p>
                </div>
                <span className="w-2 h-2 rounded-full bg-secondary-fixed shrink-0 animate-pulse-dot" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Footer */}
        <div className="text-[10px] text-white/30 relative z-10">
          © {new Date().getFullYear()} TrustLedger Inc. All rights reserved.
        </div>
      </div>

      {/* ── Right Panel: Register Form ─────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 md:p-12 lg:py-16 bg-surface-container-lowest overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md my-auto"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-6 md:hidden">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary-fixed text-base" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            </div>
            <span className="font-poppins font-bold text-lg text-primary tracking-tight">TrustLedger</span>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins mb-2">Create Your Account</h1>
            <p className="text-sm text-on-surface-variant">Sign up for a 14-day free trial. No credit card required.</p>
          </div>

          <form onSubmit={handleRegister} className="flex flex-col gap-4">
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
              success={fullName.length > 2}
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
              success={email.includes("@") && email.includes(".")}
              required
            />

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                Phone Number <span className="text-error">*</span>
              </label>
              <div className="flex gap-2">
                <select
                  className="px-3 py-3 bg-white border-2 border-outline-variant/50 rounded-xl font-body-md text-on-surface focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary transition-all text-sm cursor-pointer"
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
                    flex-1 px-4 py-3 bg-white border-2 rounded-xl text-sm text-on-surface
                    focus:outline-none focus:ring-3 focus:ring-secondary/25 focus:border-secondary
                    transition-all duration-200 placeholder:text-on-surface-variant/40
                    ${errors.phone ? "border-error bg-error-container/5" : "border-outline-variant/50"}
                  `}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  required
                />
              </div>
              {errors.phone && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-error font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">error</span>
                  {errors.phone}
                </motion.span>
              )}
              <span className="text-[10px] text-on-surface-variant/60">For WhatsApp reminders & 2FA verification</span>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <Input
                label="Password"
                type="password"
                placeholder="At least 6 characters"
                showPasswordToggle
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: undefined });
                }}
                error={errors.password}
                required
              />
              <PasswordStrengthMeter password={password} />
            </div>

            {/* Terms */}
            <div className="flex items-start gap-2.5 mt-1">
              <input
                id="terms"
                type="checkbox"
                required
                className="w-4 h-4 rounded border-2 border-outline-variant/50 mt-0.5 text-secondary focus:ring-secondary accent-secondary cursor-pointer"
              />
              <label htmlFor="terms" className="text-xs text-on-surface-variant select-none leading-relaxed cursor-pointer">
                By creating an account, you agree to the{" "}
                <Link href="#" className="text-secondary hover:underline font-semibold">Terms of Service</Link>
                {" "}and{" "}
                <Link href="#" className="text-secondary hover:underline font-semibold">Privacy Policy</Link>.
              </label>
            </div>

            <Button type="submit" className="w-full mt-2" loading={isSubmitting} shimmer>
              Create Account
            </Button>
          </form>

          {/* Social */}
          <div className="mt-6 text-center">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-outline-variant/25" />
              <span className="flex-shrink mx-4 text-[10px] text-on-surface-variant/50 font-bold uppercase tracking-widest">
                Or sign up with
              </span>
              <div className="flex-grow border-t border-outline-variant/25" />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <button className="flex items-center justify-center gap-2 py-3 border-2 border-outline-variant/30 rounded-xl bg-white hover:bg-surface-container hover:border-outline-variant/50 transition-premium text-sm font-medium text-on-surface group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.2-5.136 4.2A5.76 5.76 0 0 1 8.2 12.8a5.76 5.76 0 0 1 5.79-5.8c1.498 0 2.862.57 3.896 1.503l3.07-3.07A9.97 9.97 0 0 0 13.99 2c-5.523 0-10 4.477-10 10s4.477 10 10 10c5.753 0 10-4.04 10-10 0-.67-.06-1.32-.176-1.715H12.24Z"/>
                </svg>
                Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 border-2 border-outline-variant/30 rounded-xl bg-white hover:bg-surface-container hover:border-outline-variant/50 transition-premium text-sm font-medium text-on-surface group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                </svg>
                Facebook
              </button>
            </div>

            <p className="mt-6 text-sm text-on-surface-variant">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-secondary hover:text-secondary/80 transition-colors">
                Sign in →
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
