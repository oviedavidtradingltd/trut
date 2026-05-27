"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const testimonials = [
  {
    quote: "TrustLedger reduced our rent collection disputes to zero. Our tenants love the automated WhatsApp receipts!",
    name: "Aliko Oduola",
    role: "Property Owner, 45 units",
    location: "Lagos, Nigeria",
    avatar: "AO",
  },
  {
    quote: "I manage 12 properties across Nairobi. The M-Pesa integration saves me hours every month.",
    name: "Wanjiku Kamau",
    role: "Estate Manager",
    location: "Nairobi, Kenya",
    avatar: "WK",
  },
  {
    quote: "The offline mode is a game-changer. All data synced perfectly when connectivity returned.",
    name: "Kwame Asante",
    role: "Landlord, 8 units",
    location: "Accra, Ghana",
    avatar: "KA",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      {/* ── Left Panel: Social Proof ───────────────────── */}
      <div className="hidden md:flex md:w-[45%] bg-gradient-animated p-10 lg:p-14 text-on-primary flex-col justify-between relative overflow-hidden">
        {/* Texture overlay */}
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

        {/* Rotating testimonials */}
        <div className="my-auto relative z-10 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-secondary-fixed text-xs font-semibold mb-8">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
              SECURE RENT MANAGEMENT
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold font-poppins leading-tight mb-6">
              The professional way to manage rent in Africa.
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-10">
              End manual spreadsheets and notebook tracking. Gain instant bank matching, USSD landlord access, and WhatsApp collection reminders.
            </p>
          </motion.div>

          {/* Testimonial Card */}
          <div className="relative h-44 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-white/8 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-xl"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="material-symbols-outlined text-accent text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-white/90 text-sm italic leading-relaxed mb-4">
                  &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary-fixed/40 to-white/20 flex items-center justify-center text-white text-xs font-bold">
                    {testimonials[currentTestimonial].avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{testimonials[currentTestimonial].name}</p>
                    <p className="text-white/50 text-xs">{testimonials[currentTestimonial].role} · {testimonials[currentTestimonial].location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex gap-2 mt-5">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentTestimonial(i)}
                className={`rounded-full transition-all duration-300 ${
                  currentTestimonial === i ? "w-6 h-1.5 bg-secondary-fixed" : "w-1.5 h-1.5 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-[10px] text-white/30 relative z-10">
          © {new Date().getFullYear()} TrustLedger Inc. All rights reserved.
        </div>
      </div>

      {/* ── Right Panel: Login Form ────────────────────── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 md:p-16 bg-surface-container-lowest overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="flex items-center gap-2.5 mb-8 md:hidden">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary-fixed text-base" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            </div>
            <span className="font-poppins font-bold text-lg text-primary tracking-tight">TrustLedger</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-primary font-poppins mb-2">Welcome Back</h1>
            <p className="text-sm text-on-surface-variant">Sign in to manage your properties and collections.</p>
          </div>

          <form onSubmit={handleLogin} className="flex flex-col gap-5">
            <Input
              label="Email Address"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              error={errors.email}
              required
            />

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  Password
                </label>
                <Link href="#" className="text-xs font-semibold text-secondary hover:text-secondary/80 transition-colors">
                  Forgot Password?
                </Link>
              </div>
              <Input
                label=""
                type="password"
                placeholder="••••••••"
                showPasswordToggle
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: undefined });
                }}
                error={errors.password}
                required
              />
            </div>

            <div className="flex items-center gap-2.5 mt-1">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-2 border-outline-variant/50 text-secondary focus:ring-secondary accent-secondary cursor-pointer"
              />
              <label htmlFor="remember" className="text-sm text-on-surface-variant select-none cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            <Button type="submit" className="w-full mt-2" loading={isSubmitting} shimmer>
              Sign In
            </Button>
          </form>

          {/* Social Logins */}
          <div className="mt-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-outline-variant/25" />
              <span className="flex-shrink mx-4 text-[10px] text-on-surface-variant/50 font-bold uppercase tracking-widest">
                Or continue with
              </span>
              <div className="flex-grow border-t border-outline-variant/25" />
            </div>

            <div className="grid grid-cols-2 gap-3 mt-5">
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

            <p className="mt-8 text-center text-sm text-on-surface-variant">
              Don't have an account?{" "}
              <Link href="/register" className="font-semibold text-secondary hover:text-secondary/80 transition-colors">
                Create an account →
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
