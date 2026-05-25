import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-surface-container dark:bg-inverse-surface w-full pt-16 pb-8 px-container-margin-mobile md:px-container-margin-desktop mt-section-gap">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-component-gap">
        <div className="space-y-6">
          <div className="font-headline-sm font-bold text-primary dark:text-inverse-primary">TrustLedger</div>
          <p className="text-on-surface-variant font-body-sm max-w-xs">The intelligent backbone for Africa's rental economy. Rent Smart. Live Secure.</p>
        </div>
        <div>
          <h4 className="font-headline-sm text-primary mb-6">Offices</h4>
          <ul className="space-y-4">
            <li className="text-on-surface-variant font-body-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">location_on</span>
              Lagos: Victoria Island, Nigeria
            </li>
            <li className="text-on-surface-variant font-body-sm flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">location_on</span>
              Nairobi: Westlands, Kenya
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-sm text-primary mb-6">Quick Links</h4>
          <div className="grid grid-cols-2 gap-4">
            <Link className="text-on-surface-variant font-body-sm hover:text-primary transition-colors underline" href="/login">Login</Link>
            <Link className="text-on-surface-variant font-body-sm hover:text-primary transition-colors underline" href="/register">Register</Link>
            <Link className="text-on-surface-variant font-body-sm hover:text-primary transition-colors underline" href="/dashboard">Dashboard</Link>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-outline-variant/30 text-center">
        <p className="text-on-surface-variant font-body-sm">© {new Date().getFullYear()} TrustLedger. Rent Smart. Live Secure.</p>
      </div>
    </footer>
  );
}
