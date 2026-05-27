"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StatCounter } from "@/components/ui/StatCounter";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";

/* ─── Animation Variants ──────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Data ────────────────────────────────────────────────────── */
const features = [
  {
    icon: "chat_bubble",
    title: "WhatsApp-First Interface",
    desc: "No need to download heavy apps. Tenants pay, raise tickets, and download receipts directly through our official WhatsApp bot.",
    bg: "bg-white",
    large: true,
  },
  {
    icon: "account_balance",
    title: "Global Reconciliation",
    desc: "Track bank transfers and mobile money in one unified dashboard view.",
    bg: "bg-primary text-on-primary",
    dark: true,
  },
  {
    icon: "offline_pin",
    title: "Offline Storage",
    desc: "Manage data without internet; syncs automatically when you're back online.",
    bg: "bg-surface-container-low",
  },
  {
    icon: "phone_iphone",
    title: "USSD Access",
    desc: "Enable payments for tenants with feature phones via *384*404#.",
    bg: "bg-surface-container-low",
  },
  {
    icon: "gavel",
    title: "Legal Notices",
    desc: "Generate legally-binding eviction or rent increment notices in seconds.",
    bg: "bg-white",
  },
  {
    icon: "handyman",
    title: "Maintenance",
    desc: "Track repair requests with photo proof and cost estimations.",
    bg: "bg-white",
  },
];

const howItWorks = [
  {
    step: "01",
    icon: "domain_add",
    title: "Add Your Property",
    desc: "Set up your portfolio in under 5 minutes. Add units, set rent amounts, and define your collection cycle.",
  },
  {
    step: "02",
    icon: "person_add",
    title: "Invite Your Tenants",
    desc: "Tenants receive a WhatsApp message with their unique virtual account details. No app downloads needed.",
  },
  {
    step: "03",
    icon: "payments",
    title: "Collect Rent Automatically",
    desc: "Payments are matched instantly. WhatsApp receipts are sent automatically. Disputes become history.",
  },
];

const testimonials = [
  {
    quote: "TrustLedger reduced our rent collection disputes to zero. Our tenants love the automated WhatsApp receipts!",
    name: "Aliko Oduola",
    role: "Property Owner, 45 units",
    location: "Lagos, Nigeria",
    flag: "🇳🇬",
    avatar: "AO",
    rating: 5,
  },
  {
    quote: "I manage 12 properties across Nairobi and this tool saves me hours every month. The M-Pesa integration is seamless.",
    name: "Wanjiku Kamau",
    role: "Estate Manager",
    location: "Nairobi, Kenya",
    flag: "🇰🇪",
    avatar: "WK",
    rating: 5,
  },
  {
    quote: "The offline mode saved us during a 3-day internet outage. All data synced perfectly when connectivity returned.",
    name: "Kwame Asante",
    role: "Landlord, 8 units",
    location: "Accra, Ghana",
    flag: "🇬🇭",
    avatar: "KA",
    rating: 5,
  },
];

const faqs = [
  {
    q: "Does TrustLedger work without internet?",
    a: "Yes! TrustLedger is built offline-first. You can manage payments, log collections, and issue receipts without internet. Everything syncs automatically when you're back online.",
  },
  {
    q: "What payment methods do tenants support?",
    a: "Bank transfers, M-Pesa STK Push, USSD (*384*404#), mobile money (MTN, Airtel), and cash reconciliation. We support all major African payment rails.",
  },
  {
    q: "Are receipts legally valid in Nigeria and Kenya?",
    a: "Yes. Our digital receipts include transaction IDs, timestamps, bank references, and are compliant with CBN and CBK requirements for electronic records.",
  },
  {
    q: "How does WhatsApp integration work?",
    a: "We use the official WhatsApp Business API. Tenants interact with our verified bot to receive rent reminders, confirm payments, and download receipts — no app needed.",
  },
  {
    q: "Can I manage multiple properties?",
    a: "Absolutely. TrustLedger is built for portfolios of all sizes — from 1 unit to 1,000+. Our Pro and Enterprise plans support unlimited properties.",
  },
  {
    q: "Is my financial data secure?",
    a: "We use 256-bit AES encryption for all data, are CBN-compliant, and never store card details. All API keys are hashed and secured in a HSM vault.",
  },
];

/* ─── Sub-components ──────────────────────────────────────────── */
function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      className="border-b border-outline-variant/20 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
      >
        <span className="font-semibold text-primary text-sm md:text-base group-hover:text-secondary transition-colors">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="material-symbols-outlined text-on-surface-variant shrink-0 text-xl"
        >
          add
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-on-surface-variant text-sm leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="material-symbols-outlined text-accent text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
          star
        </span>
      ))}
    </div>
  );
}

/* ─── Main Page ───────────────────────────────────────────────── */
export default function LandingPage() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const statsRef = useRef(null);

  return (
    <>
      {/* ═══════════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden bg-hero-gradient">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />
        <div className="absolute -top-20 right-1/4 w-80 h-80 bg-primary-fixed/20 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-container-margin-mobile md:px-container-margin-desktop w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

            {/* LEFT: Copy */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex-1 text-center lg:text-left z-10"
            >
              {/* Eyebrow badge */}
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container/30 border border-secondary/20 text-secondary text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse-dot" />
                Built for Nigeria, Kenya, Ghana & Beyond
              </motion.div>

              {/* Headline */}
              <motion.h1 variants={fadeUp} className="text-display-md md:text-display-lg font-poppins text-primary mb-6 leading-[1.05]">
                Rent Management Built For{" "}
                <span className="relative inline-block">
                  <span className="text-gradient-primary">Africa's Realities.</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="6" viewBox="0 0 300 6" fill="none">
                    <path d="M0 3 Q75 0 150 3 Q225 6 300 3" stroke="#006c49" strokeWidth="2.5" strokeLinecap="round"/>
                  </svg>
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p variants={fadeUp} className="text-body-lg text-on-surface-variant mb-10 max-w-xl mx-auto lg:mx-0">
                WhatsApp-first rent collection, automated receipts, and offline-first support for landlords and tenants across the continent.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/register">
                  <Button size="lg" shimmer className="w-full sm:w-auto shadow-lg shadow-primary/25">
                    <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                    Start Free — No Credit Card
                  </Button>
                </Link>
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  <span className="material-symbols-outlined text-lg">play_circle</span>
                  Watch 2-min Demo
                </Button>
              </motion.div>

              {/* Social Proof Strip */}
              <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                <div className="flex -space-x-2">
                  {["CO", "MW", "AN", "BC", "ZB"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary to-primary border-2 border-white flex items-center justify-center text-white text-[10px] font-bold"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div>
                  <StarRating count={5} />
                  <p className="text-sm text-on-surface-variant mt-1">
                    Trusted by <strong className="text-primary">500+</strong> property managers across Africa
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* RIGHT: Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 relative flex justify-center items-center z-10"
            >
              {/* Main phone mockup */}
              <div className="relative z-10 w-72 md:w-80">
                <div className="rounded-[3rem] p-3 bg-white shadow-2xl border border-outline-variant/20 animate-float">
                  <div className="rounded-[2.5rem] overflow-hidden bg-surface-container-low">
                    {/* Mockup Dashboard UI */}
                    <div className="bg-primary px-4 py-3">
                      <p className="text-white/60 text-[10px] font-medium">TRUSTLEDGER DASHBOARD</p>
                      <p className="text-white font-bold text-lg">₦4,850,000</p>
                      <p className="text-secondary-fixed text-xs">Total collected this month ↑14.2%</p>
                    </div>
                    <div className="p-3 space-y-2">
                      {[
                        { name: "Chinedu Okafor", amt: "₦250,000", status: "Verified", color: "bg-secondary" },
                        { name: "Muthoni Mwangi", amt: "KSh 45,000", status: "Verified", color: "bg-secondary" },
                        { name: "Amara Nwosu", amt: "₦250,000", status: "Pending", color: "bg-accent" },
                      ].map((tx) => (
                        <div key={tx.name} className="bg-white rounded-xl p-2.5 flex items-center justify-between shadow-sm">
                          <div>
                            <p className="text-primary font-semibold text-xs">{tx.name}</p>
                            <p className="text-on-surface-variant text-[9px]">{tx.amt}</p>
                          </div>
                          <span className={`${tx.color} text-white text-[8px] px-2 py-0.5 rounded-full font-bold`}>{tx.status}</span>
                        </div>
                      ))}
                    </div>
                    <div className="px-3 pb-3">
                      <div className="bg-secondary-container/20 rounded-xl p-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
                        <div className="flex-1">
                          <div className="flex justify-between text-[9px] text-on-surface-variant mb-1">
                            <span>Collection Rate</span><span className="text-secondary font-bold">95.8%</span>
                          </div>
                          <div className="h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
                            <div className="h-full bg-secondary rounded-full" style={{ width: "95.8%" }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating WhatsApp Widget */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
                  className="absolute -right-10 top-24 bg-white p-3.5 rounded-2xl shadow-xl border border-outline-variant/20 flex items-center gap-3 max-w-[180px]"
                >
                  <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[9px] text-on-surface-variant leading-none mb-0.5">WhatsApp Bot</p>
                    <p className="text-xs font-bold text-primary leading-tight">"Rent paid! ✅ Receipt sent"</p>
                  </div>
                </motion.div>

                {/* Floating Receipt Widget */}
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1.5 }}
                  className="absolute -left-10 bottom-20 bg-white p-3 rounded-2xl shadow-xl border border-outline-variant/20"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-secondary-container/30 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>receipt_long</span>
                    </div>
                    <div>
                      <p className="text-[9px] text-on-surface-variant">Receipt Generated</p>
                      <p className="text-xs font-bold text-primary">#TXN-9021 ✓</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Background glow */}
              <div className="absolute inset-0 bg-secondary/5 rounded-full blur-3xl scale-150 -z-10" />
            </motion.div>
          </div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-on-surface-variant/50 font-medium">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-8 rounded-full border-2 border-outline-variant/30 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 bg-secondary/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════
          ANIMATED STATS SECTION
      ══════════════════════════════════════════════ */}
      <section className="section-alt py-16 border-y border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-container-margin-mobile md:px-container-margin-desktop">
          <motion.div
            ref={statsRef}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { value: 500, suffix: "+", label: "Property Managers", icon: "people" },
              { value: 2, prefix: "₦", suffix: "B+", label: "Rent Collected", icon: "payments" },
              { value: 98, suffix: "%", label: "On-Time Collection Rate", icon: "trending_up" },
              { value: 4, suffix: " Countries", label: "Across Africa", icon: "public" },
            ].map((stat, i) => (
              <motion.div key={i} custom={i} variants={fadeUp} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 flex items-center justify-center mx-auto mb-4">
                  <span className="material-symbols-outlined text-secondary text-2xl">{stat.icon}</span>
                </div>
                <p className="text-3xl md:text-4xl font-bold text-primary font-poppins">
                  {stat.prefix}
                  <StatCounter end={stat.value} suffix={stat.suffix} duration={1800} />
                </p>
                <p className="text-sm text-on-surface-variant mt-1 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PROBLEM SECTION
      ══════════════════════════════════════════════ */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop"
        id="problem"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} className="text-center mb-16 max-w-3xl mx-auto">
            <span className="inline-block px-4 py-1.5 rounded-full bg-error-container/20 text-error text-sm font-semibold mb-4">
              The Problem
            </span>
            <h2 className="text-headline-lg md:text-display-md text-primary mb-4">
              The Chaos of Manual Management
            </h2>
            <p className="text-body-lg text-on-surface-variant">
              Traditional property management in emerging markets is broken. We fix the friction points that waste your time and money.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: "menu_book",
                title: "Manual Notebooks",
                desc: "Paper records are easily lost, damaged, or manipulated. Digital tracking ensures one source of truth.",
              },
              {
                icon: "receipt_long",
                title: "Lost Receipts",
                desc: "Manual receipting leads to disputes. Our automated digital receipts are instant and tamper-proof.",
              },
              {
                icon: "warning",
                title: "Payment Disputes",
                desc: "End the \"I sent it\" vs \"I haven't seen it\" drama with real-time bank and mobile money reconciliation.",
              },
            ].map((item, i) => (
              <motion.div key={i} custom={i} variants={fadeUp}>
                <Card hoverEffect animate className="flex flex-col items-center text-center group">
                  <div className="w-16 h-16 bg-error-container/15 rounded-2xl flex items-center justify-center mb-6 text-error group-hover:scale-110 group-hover:bg-error-container/25 transition-all duration-300">
                    <span className="material-symbols-outlined text-3xl">{item.icon}</span>
                  </div>
                  <h3 className="text-headline-sm text-primary mb-3">{item.title}</h3>
                  <p className="text-on-surface-variant text-body-md">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════ */}
      <section className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop section-alt" id="how-it-works">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/30 text-secondary text-sm font-semibold mb-4">
                How It Works
              </span>
              <h2 className="text-headline-lg md:text-display-md text-primary mb-4">
                Up and Running in Minutes
              </h2>
              <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Three simple steps to a fully automated, professional rental operation.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Connecting line */}
              <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-secondary/20 via-secondary to-secondary/20" style={{ left: "20%", right: "20%" }} />

              {howItWorks.map((step, i) => (
                <motion.div key={i} custom={i} variants={fadeUp} className="relative flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-6 shadow-lg shadow-primary/25 relative z-10">
                    <span className="material-symbols-outlined text-secondary-fixed text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {step.icon}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-secondary/60 tracking-widest uppercase mb-2">{step.step}</span>
                  <h3 className="text-headline-sm text-primary mb-3">{step.title}</h3>
                  <p className="text-on-surface-variant text-body-md">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FEATURES SECTION (BENTO GRID)
      ══════════════════════════════════════════════ */}
      <motion.section
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop"
        id="features"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed/30 text-primary text-sm font-semibold mb-4">
                Features
              </span>
              <h2 className="text-headline-lg md:text-display-md text-primary mb-4">
                Powerful Tools for Modern Growth
              </h2>
              <p className="text-body-lg text-on-surface-variant max-w-xl">
                Every tool you need to scale from one unit to a thousand, all in your pocket.
              </p>
            </div>
          </motion.div>

          <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Large Feature: WhatsApp */}
            <motion.div
              variants={fadeUp}
              className="md:col-span-2 md:row-span-2 bg-white p-8 rounded-3xl border border-outline-variant/20 shadow-card flex flex-col justify-between hover:shadow-card-hover hover:-translate-y-1 transition-premium group"
            >
              <div>
                <div className="w-14 h-14 bg-[#25D366]/10 rounded-2xl flex items-center justify-center mb-8">
                  <svg className="w-7 h-7 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
                  </svg>
                </div>
                <h3 className="text-headline-lg text-primary mb-4">WhatsApp-First Interface</h3>
                <p className="text-on-surface-variant text-body-md mb-8">
                  No need to download heavy apps. Tenants pay, raise tickets, and download receipts directly through our official WhatsApp bot. Works on 2G networks.
                </p>
              </div>
              {/* WhatsApp chat mock */}
              <div className="bg-[#e5ddd5] rounded-2xl p-4 space-y-3">
                {[
                  { msg: "Hello! Your rent of ₦250,000 is due on June 1st.", from: "bot" },
                  { msg: "I want to pay rent 💰", from: "user" },
                  { msg: "Payment confirmed! ✅ Receipt sent. Thank you!", from: "bot" },
                ].map((chat, i) => (
                  <div key={i} className={`flex ${chat.from === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-xs shadow-sm ${
                      chat.from === "bot" ? "bg-white text-on-surface rounded-tl-sm" : "bg-[#dcf8c6] text-on-surface rounded-tr-sm"
                    }`}>
                      {chat.msg}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dark Feature: Reconciliation */}
            <motion.div
              variants={fadeUp}
              className="md:col-span-2 bg-primary p-8 rounded-3xl text-on-primary flex items-center justify-between overflow-hidden relative group hover:scale-[1.01] transition-premium shadow-lg shadow-primary/20"
            >
              <div className="relative z-10">
                <h3 className="text-headline-sm mb-2">Global Reconciliation</h3>
                <p className="text-on-primary-container opacity-80 text-sm">Track bank transfers and mobile money in one view. Zero disputes.</p>
                <div className="flex gap-3 mt-5 flex-wrap">
                  {["Wema Bank", "M-Pesa", "GTBank", "Paystack"].map((b) => (
                    <span key={b} className="px-2.5 py-1 rounded-lg bg-white/10 text-white/80 text-xs font-medium">{b}</span>
                  ))}
                </div>
              </div>
              <span className="material-symbols-outlined text-7xl opacity-15 group-hover:opacity-25 group-hover:scale-110 transition-all duration-500">account_balance</span>
            </motion.div>

            {/* Small Feature Cards */}
            {[
              { icon: "offline_pin", title: "Offline Storage", desc: "Syncs automatically when online.", bg: "bg-surface-container-low hover:bg-white" },
              { icon: "phone_iphone", title: "USSD *384*404#", desc: "Works on any feature phone, anywhere.", bg: "bg-surface-container-low hover:bg-white" },
              { icon: "gavel", title: "Legal Notices", desc: "Generate binding eviction notices instantly.", bg: "bg-white hover:bg-primary-fixed/10" },
              { icon: "handyman", title: "Maintenance", desc: "Track repairs with photo proof.", bg: "bg-white hover:bg-primary-fixed/10" },
            ].map((feat, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={fadeUp}
                className={`${feat.bg} p-6 rounded-3xl border border-outline-variant/20 shadow-sm hover:shadow-card transition-premium group cursor-default`}
              >
                <div className="w-10 h-10 bg-secondary-container/20 rounded-xl flex items-center justify-center mb-4 text-secondary group-hover:scale-110 group-hover:bg-secondary-container/30 transition-all">
                  <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>{feat.icon}</span>
                </div>
                <h4 className="text-headline-sm text-primary mb-2">{feat.title}</h4>
                <p className="text-on-surface-variant text-sm">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════════════ */}
      <section className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop section-alt" id="testimonials">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent-container/40 text-on-accent-container text-sm font-semibold mb-4">
                Social Proof
              </span>
              <h2 className="text-headline-lg md:text-display-md text-primary mb-4">
                Loved by Property Managers Across Africa
              </h2>
              <p className="text-body-lg text-on-surface-variant">
                Real stories from real landlords solving real problems.
              </p>
            </motion.div>

            {/* Testimonial Cards */}
            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={fadeUp}
                  className={`bg-white rounded-3xl p-7 border shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-premium cursor-default ${
                    activeTestimonial === i ? "border-secondary/30 ring-2 ring-secondary/10" : "border-outline-variant/20"
                  }`}
                  onClick={() => setActiveTestimonial(i)}
                >
                  <StarRating count={t.rating} />
                  <p className="text-on-surface text-sm leading-relaxed mt-4 mb-6 italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-white text-xs font-bold shadow-sm">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-primary text-sm">{t.name}</p>
                      <p className="text-xs text-on-surface-variant">{t.role} · {t.flag} {t.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`rounded-full transition-all duration-300 ${
                    activeTestimonial === i ? "w-6 h-2 bg-secondary" : "w-2 h-2 bg-outline-variant"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PRICING SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop section-alt" id="pricing">
        <div className="max-w-7xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.div variants={fadeUp} className="text-center mb-16">
              <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/30 text-secondary text-sm font-semibold mb-4">
                Pricing
              </span>
              <h2 className="text-headline-lg md:text-display-md text-primary mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                Start free. Scale as you grow. No hidden fees, no surprises — just professional property management at every level.
              </p>
            </motion.div>

            <motion.div variants={stagger} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {[
                {
                  name: "Starter",
                  price: "Free",
                  period: "Forever",
                  desc: "Perfect for landlords managing a single property or testing the waters.",
                  features: [
                    "Up to 5 units",
                    "WhatsApp reminders",
                    "Basic bank reconciliation",
                    "Digital receipts",
                    "Mobile dashboard",
                    "Email support",
                  ],
                  cta: "Get Started Free",
                  ctaHref: "/register",
                  highlight: false,
                  badge: null,
                },
                {
                  name: "Pro",
                  price: "₦15,000",
                  period: "/ month",
                  desc: "For growing portfolios that need automation and multi-property management.",
                  features: [
                    "Up to 50 units",
                    "Unlimited WhatsApp blasts",
                    "M-Pesa + USSD integration",
                    "Auto legal notice generator",
                    "Maintenance ticket system",
                    "Advanced analytics",
                    "Priority support (24h)",
                    "Custom reminder templates",
                  ],
                  cta: "Start 14-Day Trial",
                  ctaHref: "/register",
                  highlight: true,
                  badge: "Most Popular",
                },
                {
                  name: "Enterprise",
                  price: "Custom",
                  period: "Contact us",
                  desc: "For estate agencies, REITs, and large portfolios across multiple cities.",
                  features: [
                    "Unlimited units & properties",
                    "Dedicated account manager",
                    "Custom API integrations",
                    "Multi-currency support",
                    "White-label dashboard",
                    "SLA uptime guarantee",
                    "On-site training",
                    "Compliance reporting",
                  ],
                  cta: "Contact Sales",
                  ctaHref: "/register",
                  highlight: false,
                  badge: null,
                },
              ].map((plan, i) => (
                <motion.div
                  key={plan.name}
                  custom={i}
                  variants={fadeUp}
                  className={`relative rounded-3xl flex flex-col ${
                    plan.highlight
                      ? "bg-primary text-on-primary shadow-2xl shadow-primary/30 scale-[1.02] md:scale-105 border-2 border-primary"
                      : "bg-white border border-outline-variant/20 shadow-card hover:shadow-card-hover transition-premium"
                  }`}
                >
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="px-4 py-1 rounded-full bg-secondary text-white text-xs font-bold shadow-lg whitespace-nowrap">
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div className="p-8 flex flex-col gap-6 flex-1">
                    <div>
                      <p className={`text-sm font-bold uppercase tracking-widest mb-2 ${plan.highlight ? "text-secondary-fixed/70" : "text-on-surface-variant/60"}`}>
                        {plan.name}
                      </p>
                      <div className="flex items-end gap-1 mb-3">
                        <span className={`text-4xl font-bold font-poppins ${plan.highlight ? "text-white" : "text-primary"}`}>
                          {plan.price}
                        </span>
                        <span className={`text-sm mb-1 ${plan.highlight ? "text-white/60" : "text-on-surface-variant"}`}>
                          {plan.period}
                        </span>
                      </div>
                      <p className={`text-sm leading-relaxed ${plan.highlight ? "text-white/70" : "text-on-surface-variant"}`}>
                        {plan.desc}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-3 flex-1">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span
                            className={`material-symbols-outlined text-sm shrink-0 mt-0.5 ${plan.highlight ? "text-secondary-fixed" : "text-secondary"}`}
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            check_circle
                          </span>
                          <span className={`text-sm ${plan.highlight ? "text-white/85" : "text-on-surface-variant"}`}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <a href={plan.ctaHref}>
                      <Button
                        className={`w-full ${
                          plan.highlight
                            ? "bg-white text-primary hover:bg-white/95 shadow-lg font-bold"
                            : ""
                        }`}
                        variant={plan.highlight ? "primary" : "secondary"}
                        shimmer={plan.highlight}
                      >
                        {plan.cta}
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </Button>
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Note */}
            <motion.p variants={fadeUp} className="text-center text-sm text-on-surface-variant/60 mt-10">
              All prices are in Nigerian Naira. Kenyan and Ghanaian pricing available on request. 
              <span className="font-semibold text-secondary"> No credit card required</span> for Starter or trial.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FAQ SECTION
      ══════════════════════════════════════════════ */}
      <section className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop">
        <div className="max-w-3xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.div variants={fadeUp} className="text-center mb-12">
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-fixed/30 text-primary text-sm font-semibold mb-4">
                FAQ
              </span>
              <h2 className="text-headline-lg md:text-display-md text-primary">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <motion.div variants={stagger} className="bg-white rounded-3xl border border-outline-variant/20 shadow-card px-6 md:px-8">
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} index={i} />
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FINAL CTA SECTION
      ══════════════════════════════════════════════ */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
        className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            variants={fadeUp}
            className="relative bg-gradient-animated p-12 md:p-20 rounded-[3rem] text-center text-on-primary overflow-hidden shadow-2xl shadow-primary/30"
          >
            {/* Background decoration */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-secondary-fixed/10 rounded-full" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl" />

            <div className="relative z-10">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-secondary-fixed text-sm font-semibold mb-8">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
                14-Day Free Trial · No Credit Card
              </motion.div>

              <motion.h2 variants={fadeUp} className="text-headline-lg md:text-display-md font-poppins font-bold mb-6 leading-tight">
                Stop Managing Rent<br />With Notebooks.
              </motion.h2>

              <motion.p variants={fadeUp} className="text-body-lg mb-10 max-w-2xl mx-auto text-white/80">
                Join thousands of property owners who have professionalized their rental business with TrustLedger.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register">
                  <Button
                    size="xl"
                    className="bg-white text-primary hover:bg-white/95 shadow-2xl w-full sm:w-auto font-bold"
                    shimmer
                  >
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                    Start Free Trial
                  </Button>
                </Link>
                <Button size="xl" variant="glass" className="w-full sm:w-auto">
                  <span className="material-symbols-outlined">contact_support</span>
                  Contact Sales
                </Button>
              </motion.div>

              <motion.p variants={fadeUp} className="mt-8 text-sm text-white/50">
                No credit card required · Cancel anytime · Setup in under 10 minutes
              </motion.p>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
}
