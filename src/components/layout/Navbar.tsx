import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-outline-variant/30 shadow-sm h-16 flex justify-between items-center px-container-margin-mobile md:px-container-margin-desktop">
      <Link href="/" className="flex items-center gap-2 text-headline-sm font-bold text-primary">
        <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
        TrustLedger
      </Link>
      <div className="hidden md:flex gap-8 items-center">
        <Link className="font-label-md text-label-md text-primary font-bold" href="/">Home</Link>
        <Link className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="/#problem">Why Us</Link>
        <Link className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="/#features">Features</Link>
        <Link className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="/#how-it-works">How It Works</Link>
      </div>
      <div className="flex items-center gap-4">
        <Link href="/login" className="hidden sm:block font-label-md text-on-surface-variant hover:text-primary transition-colors">
          Log in
        </Link>
        <Link href="/register">
          <Button size="sm">Get Started</Button>
        </Link>
      </div>
    </nav>
  );
}
