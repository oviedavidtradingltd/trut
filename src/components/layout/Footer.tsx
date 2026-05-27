import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Features", href: "/#features" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Security", href: "#" },
    { label: "Changelog", href: "#" },
  ],
  Solutions: [
    { label: "Landlords", href: "#" },
    { label: "Property Managers", href: "#" },
    { label: "Tenants", href: "#" },
    { label: "Estate Associations", href: "#" },
    { label: "Developers", href: "#" },
  ],
  Company: [
    { label: "About Us", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press Kit", href: "#" },
    { label: "Contact", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

const socialLinks = [
  {
    label: "WhatsApp",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
      </svg>
    ),
    href: "#",
    color: "hover:text-[#25D366]",
  },
  {
    label: "Twitter",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    href: "#",
    color: "hover:text-[#1DA1F2]",
  },
  {
    label: "LinkedIn",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
    href: "#",
    color: "hover:text-[#0A66C2]",
  },
];

export function Footer() {
  return (
    <footer className="bg-primary w-full relative overflow-hidden mt-section-gap">
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 80%, #6ffbbe 0%, transparent 50%), radial-gradient(circle at 80% 20%, #4edea3 0%, transparent 50%)"
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-container-margin-mobile md:px-container-margin-desktop pt-16 pb-8">

        {/* Top Section: Brand + Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 pb-12 border-b border-white/10">

          {/* Brand Column */}
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary-fixed/20 border border-white/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-secondary-fixed text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  security
                </span>
              </div>
              <span className="font-poppins font-bold text-2xl text-white tracking-tight">TrustLedger</span>
            </div>

            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              The intelligent backbone for Africa's rental economy. WhatsApp-first rent collection, instant receipts, and offline-first property management.
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-white/70 text-xs font-medium">
                <span className="material-symbols-outlined text-xs text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
                SSL Secured
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-white/70 text-xs font-medium">
                <span className="material-symbols-outlined text-xs text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                CBN Compliant
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-white/70 text-xs font-medium">
                <span className="material-symbols-outlined text-xs text-secondary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                256-bit Encrypted
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className={`text-white/40 ${s.color} transition-colors duration-200`}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-white font-semibold text-sm tracking-wide">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/50 text-sm hover:text-white/90 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Offices Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 py-8 border-b border-white/10">
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span>🇳🇬</span>
              <span>Lagos, Nigeria — Victoria Island</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span>🇰🇪</span>
              <span>Nairobi, Kenya — Westlands</span>
            </div>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <span>🇬🇭</span>
              <span>Accra, Ghana — Airport City</span>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/30">
            <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse-dot" />
            All systems operational
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} TrustLedger Inc. All rights reserved. Rent Smart. Live Secure.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Privacy</Link>
            <Link href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Terms</Link>
            <Link href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
