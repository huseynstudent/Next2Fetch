'use client';

export default function Header() {
  return (
    <header className="bg-paper border-b border-line">
      <div className="max-w-7xl mx-auto px-6 pt-6 pb-4">
        <div className="flex items-baseline justify-between">
          <a href="#" style={{ fontFamily: 'var(--font-display)' }} className="text-3xl tracking-tight text-ink">
            Store
          </a>
          <p className="hidden sm:block text-[11px] uppercase tracking-[0.2em] text-ink/50">
            Women — Men — Accessories
          </p>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between gap-8">
          <nav className="flex items-center gap-8">
            <a href="#" className="text-[13px] uppercase tracking-[0.12em] text-ink hover:text-accent transition-colors">
              Home
            </a>
            <a href="#" className="text-[13px] uppercase tracking-[0.12em] text-ink hover:text-accent transition-colors">
              About
            </a>
            <a href="#" className="text-[13px] uppercase tracking-[0.12em] text-ink hover:text-accent transition-colors">
              Contact Us
            </a>
          </nav>
          <div className="flex items-center gap-6">
            <input
              type="text" placeholder="Search"
              className="hidden sm:block bg-transparent border-b border-line focus:border-ink outline-none text-[13px] text-ink placeholder-ink/40 py-1 w-36 transition-colors"/>
            <a href="#" className="text-[13px] uppercase tracking-[0.12em] text-ink hover:text-accent transition-colors whitespace-nowrap">
              Cart (0)
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}