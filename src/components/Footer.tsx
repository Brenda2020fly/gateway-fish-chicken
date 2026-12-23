export function Footer() {
  return (
    <footer className="border-t border-gw-gold/15 bg-gw-ink py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gw-gold font-bold text-gw-ink">
            G
          </span>
          <div className="leading-tight">
            <div className="font-serif font-bold text-gw-cream">
              Gateway Fish &amp; Chicken
            </div>
            <div className="text-xs uppercase tracking-[0.25em] text-gw-gold">
              Southern Kitchen
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-gw-cream/50">
          © {new Date().getFullYear()} Gateway Fish &amp; Chicken. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}