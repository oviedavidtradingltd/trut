import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-surface-container-low pb-16 md:pb-0">
      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white border-r border-outline-variant/30 hidden md:flex flex-col fixed h-full z-20">
        <div className="h-16 flex items-center px-6 border-b border-outline-variant/30">
          <span className="material-symbols-outlined text-primary mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          <span className="font-headline-sm font-bold text-primary">TrustLedger</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary-fixed/30 text-primary font-label-md">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
            Overview
          </Link>
          <Link href="/properties" className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors font-label-md">
            <span className="material-symbols-outlined">domain</span>
            Properties
          </Link>
          <Link href="/payments" className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors font-label-md">
            <span className="material-symbols-outlined">payments</span>
            Payments
          </Link>
        </nav>
        <div className="p-4 border-t border-outline-variant/30">
          <Link href="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container hover:text-primary transition-colors font-label-md">
            <span className="material-symbols-outlined">settings</span>
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col md:ml-64">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-outline-variant/30 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
          <div className="md:hidden flex items-center gap-2 font-headline-sm font-bold text-primary">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            TrustLedger
          </div>
          <div className="flex-1"></div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">notifications</span>
            <div className="w-8 h-8 rounded-full bg-secondary-container/50 flex items-center justify-center text-primary font-bold cursor-pointer">
              J
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-8">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full z-50 pb-safe glass border-t border-outline-variant/20 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] h-16 flex justify-around items-center px-4">
        <Link href="/dashboard" className="flex flex-col items-center justify-center text-secondary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="font-label-sm text-[10px]">Overview</span>
        </Link>
        <Link href="/properties" className="flex flex-col items-center justify-center text-on-surface-variant">
          <span className="material-symbols-outlined">domain</span>
          <span className="font-label-sm text-[10px]">Properties</span>
        </Link>
        <Link href="/payments" className="flex flex-col items-center justify-center text-on-surface-variant">
          <span className="material-symbols-outlined">payments</span>
          <span className="font-label-sm text-[10px]">Payments</span>
        </Link>
      </nav>
    </div>
  );
}
