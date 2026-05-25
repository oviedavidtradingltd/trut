"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { motion } from "framer-motion";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
};

export default function LandingPage() {
  return (
    <>
      {/* SECTION 1: HERO */}
      <motion.header 
        initial="hidden" animate="visible" variants={fadeInUp}
        className="pt-32 pb-16 md:pt-48 md:pb-32 px-container-margin-mobile md:px-container-margin-desktop bg-gradient-to-b from-primary-fixed/20 to-background overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container/50 text-on-secondary-container font-label-md text-label-md mb-6">
              Optimized for Nigeria & Kenya
            </span>
            <h1 className="font-display-lg text-display-lg text-primary mb-6 leading-tight">
              Rent Management Built For <span className="text-secondary">Africa’s Realities.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
              WhatsApp-first rent collection, automated receipts, and offline-first support for landlords and tenants across the continent.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">Get Started Free</Button>
              </Link>
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">Book Demo</Button>
            </div>
            <div className="mt-8 flex items-center justify-center md:justify-start gap-4 text-on-surface-variant">
              <span className="font-body-sm text-body-sm font-medium">Trusted by 500+ Property Managers</span>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-[2.5rem] p-4 bg-white shadow-2xl border border-outline-variant/30 max-w-sm mx-auto">
              <img alt="App Dashboard Mockup" className="rounded-[2rem] w-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT2Z6qtgUcyOVgLc-SIJrBfrernExgFX8o-fmxmSNVae42VK-RkRp0f56z59_p4OoTupry4Ol4VwuwWnGyqKHnDlBObz8Qzg0yLfvEdpA4LYf1XisOIO3g5DYMzL-tD84eVESg7JX8nmUCuguURLapuoVjZJQrRwYI3l18SVH-5vkXljtR41614vrirS917lNe8U2B7u6bZaeIi-ruQqatyvkbuNgYRHfNkBY5OnkVNV3_-vE_0rcg6c_aBX5qANXTNQfLYuPbRaCW"/>
              {/* Float WhatsApp Widget */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute -right-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl border border-outline-variant/20 flex items-center gap-3 shadow-secondary/10"
              >
                <div className="w-10 h-10 bg-[#25D366] rounded-full flex items-center justify-center text-white">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                </div>
                <div>
                  <p className="font-label-sm text-[10px] text-on-surface-variant leading-none">WhatsApp Bot</p>
                  <p className="font-label-md text-label-md font-bold text-primary">"I want to pay rent"</p>
                </div>
              </motion.div>
            </div>
            {/* Background Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-fixed/30 rounded-full blur-2xl -z-10"></div>
          </div>
        </div>
      </motion.header>

      {/* SECTION 2: THE PROBLEM */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp}
        className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop bg-surface" id="problem"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">The Chaos of Manual Management</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto">Traditional property management in emerging markets is broken. We fix the friction points that waste your time.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card hoverEffect className="flex flex-col items-center text-center group hover:border-error/30">
              <div className="w-16 h-16 bg-error-container/20 rounded-2xl flex items-center justify-center mb-6 text-error group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px]">menu_book</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Manual Notebooks</h3>
              <p className="text-on-surface-variant font-body-md">Paper records are easily lost, damaged, or manipulated. Digital tracking ensures one source of truth.</p>
            </Card>
            <Card hoverEffect className="flex flex-col items-center text-center group hover:border-error/30">
              <div className="w-16 h-16 bg-error-container/20 rounded-2xl flex items-center justify-center mb-6 text-error group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px]">receipt_long</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Lost Receipts</h3>
              <p className="text-on-surface-variant font-body-md">Manual receipting leads to disputes. Our automated digital receipts are instant and tamper-proof.</p>
            </Card>
            <Card hoverEffect className="flex flex-col items-center text-center group hover:border-error/30">
              <div className="w-16 h-16 bg-error-container/20 rounded-2xl flex items-center justify-center mb-6 text-error group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-[32px]">warning</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">Payment Disputes</h3>
              <p className="text-on-surface-variant font-body-md">End the "I sent it" vs "I haven't seen it" drama with real-time bank and mobile money reconciliation.</p>
            </Card>
          </div>
        </div>
      </motion.section>

      {/* SECTION 4: CORE FEATURES */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={fadeInUp}
        className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop" id="features"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-4">Powerful Features for Modern Growth</h2>
              <p className="text-on-surface-variant max-w-xl">Every tool you need to scale from one unit to a thousand, all in your pocket.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Large Feature */}
            <div className="md:col-span-2 md:row-span-2 bg-white p-8 rounded-3xl border border-outline-variant/30 flex flex-col justify-between hover:shadow-xl transition-all">
              <div>
                <div className="w-14 h-14 bg-secondary-container/30 rounded-2xl flex items-center justify-center text-secondary mb-8">
                  <span className="material-symbols-outlined text-3xl">chat_bubble</span>
                </div>
                <h3 className="font-headline-lg text-headline-lg text-primary mb-4">WhatsApp-First Interface</h3>
                <p className="text-on-surface-variant font-body-md mb-8">No need to download heavy apps. Tenants pay, raise tickets, and download receipts directly through our official WhatsApp bot.</p>
              </div>
              <img alt="WhatsApp UI" className="rounded-2xl border border-outline-variant/20 shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1rAn3W24GD9G_Vlyi1iRK6XuluM1fcEJWXF_3AY4wpEU328IOSf55H6u-zKd3HWxvJ88Jqprg6UdwQRGatvQ3xkrogfKJXTlDFmqJFK6jqtrfeKaIVtR0boNvGV8oFXAL7waaJ856oTMZyOSFqNy9D60Barj1ohOFYg1vFpvOhtYU_IbI0sKDIiLHBVZF54Rur07rtYAr73E6SwZid1yWrGqo2w3wuPIqF-nW_ZCIEQPwhyvxmHIR-kolcrLc1lEFMQmN7kVooA7B"/>
            </div>
            
            {/* Medium Feature */}
            <div className="md:col-span-2 bg-primary p-8 rounded-3xl text-on-primary flex items-center justify-between overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="font-headline-sm text-headline-sm mb-2">Global Reconciliation</h3>
                <p className="text-on-primary-container text-body-sm opacity-80">Track bank transfers and mobile money in one view.</p>
              </div>
              <span className="material-symbols-outlined text-6xl opacity-20 transform group-hover:scale-125 transition-transform">account_balance</span>
            </div>

            {/* Small Features */}
            <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary mb-4">offline_pin</span>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-primary">Offline Storage</h4>
              <p className="text-on-surface-variant text-body-sm">Manage data without internet; syncs automatically when you're back online.</p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/20 hover:bg-white transition-colors">
              <span className="material-symbols-outlined text-secondary mb-4">phone_iphone</span>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-primary">USSD Access</h4>
              <p className="text-on-surface-variant text-body-sm">Enable payments for tenants with feature phones via *384*404#.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-outline-variant/20 shadow-sm">
              <span className="material-symbols-outlined text-secondary mb-4">gavel</span>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-primary">Legal Notices</h4>
              <p className="text-on-surface-variant text-body-sm">Generate legally-binding eviction or rent increment notices in seconds.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-outline-variant/20 shadow-sm">
              <span className="material-symbols-outlined text-secondary mb-4">handyman</span>
              <h4 className="font-headline-sm text-headline-sm mb-2 text-primary">Maintenance</h4>
              <p className="text-on-surface-variant text-body-sm">Track repair requests with photo proof and cost estimations.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* SECTION 7: FINAL CTA */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeInUp}
        className="py-section-gap px-container-margin-mobile md:px-container-margin-desktop"
      >
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-primary to-primary-container p-12 md:p-24 rounded-[3rem] text-center text-on-primary relative overflow-hidden shadow-2xl">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-secondary-fixed/10 rounded-full"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full"></div>
          <div className="relative z-10">
            <h2 className="font-display-lg text-headline-lg md:text-display-lg mb-6">Stop Managing Rent With Notebooks.</h2>
            <p className="font-body-lg text-body-lg mb-10 max-w-2xl mx-auto opacity-90">Join thousands of property owners who have professionalized their rental business with TrustLedger.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" className="bg-secondary-fixed text-on-secondary-fixed border-none hover:bg-secondary-fixed/90 w-full sm:w-auto">Start Free Trial</Button>
              </Link>
              <Button size="lg" variant="glass" className="w-full sm:w-auto">Contact Sales</Button>
            </div>
            <p className="mt-8 font-label-md text-label-md opacity-70">No credit card required. Cancel anytime.</p>
          </div>
        </div>
      </motion.section>
    </>
  );
}
