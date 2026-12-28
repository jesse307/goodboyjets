export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory">
      <div className="site-wrap flex items-center justify-between gap-6 py-4">
        <a href="#top" className="no-underline">
          <span className="block font-serif text-[1.65rem] leading-none text-forest">
            Good Boy Jets
          </span>
          <span className="mt-1 block text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brass-deep">
            Pet aviation guide
          </span>
        </a>
        <nav className="flex items-center gap-5 text-sm font-semibold text-forest-soft">
          <a href="#tool" className="hidden sm:inline hover:text-forest">
            Cost &amp; rules
          </a>
          <a href="#inquiry" className="btn-primary min-h-10 px-4 py-2 text-sm">
            Request a quote
          </a>
        </nav>
      </div>
    </header>
  );
}
