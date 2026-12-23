import { useEffect, useState } from "react";
import { ShoppingBag, Menu as MenuIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "Book A Table", href: "#book" },
  { label: "Contact", href: "#contact" },
];

export function Header({
  cartCount,
  onCartClick,
}: {
  cartCount: number;
  onCartClick: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-gw-ink/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gw-gold text-lg font-bold text-gw-ink shadow-md">
            G
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-lg font-bold tracking-wide text-gw-cream">
              Gateway
            </span>
            <span className="block text-xs uppercase tracking-[0.3em] text-gw-gold">
              Fish &amp; Chicken
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gw-cream/80 transition-colors hover:text-gw-gold"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            onClick={onCartClick}
            variant="outline"
            className="relative border-gw-gold/50 bg-transparent text-gw-cream hover:bg-gw-gold hover:text-gw-ink"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gw-gold text-xs font-bold text-gw-ink">
                {cartCount}
              </span>
            )}
          </Button>
          <Button
            className="hidden bg-gw-gold text-gw-ink hover:bg-gw-gold/90 md:inline-flex"
            onClick={() =>
              document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Book A Table
          </Button>
          <button
            className="text-gw-cream md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-gw-gold/20 bg-gw-ink/98 px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-gw-cream/80 transition-colors hover:text-gw-gold"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}