import { useState } from "react";
import { Plus, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { menuItems } from "@/data/menu";
import type { MenuCategory, MenuItem } from "@/types/menu";
import { cn } from "@/lib/utils";

const categories: { id: MenuCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fish", label: "From the Sea" },
  { id: "chicken", label: "From the Coop" },
  { id: "sides", label: "Sides" },
];

export function Menu({ onAddToCart }: { onAddToCart: (item: MenuItem) => void }) {
  const [active, setActive] = useState<MenuCategory | "all">("all");
  const [detail, setDetail] = useState<MenuItem | null>(null);

  const filtered =
    active === "all" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="relative bg-gw-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gw-rust">
              Our Menu
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-gw-ink sm:text-5xl">
              Southern Classics, Freshly Made
            </h2>
            <p className="mt-4 text-gw-ink/60">
              Every plate is prepared to order. Add favorites to your cart and
              we&apos;ll have them ready.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "rounded-full border px-5 py-2 text-sm font-medium transition-all",
                  active === c.id
                    ? "border-gw-rust bg-gw-rust text-gw-cream shadow-md"
                    : "border-gw-ink/15 bg-white text-gw-ink/70 hover:border-gw-rust/50 hover:text-gw-rust"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gw-ink/10 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-gw-ink to-gw-ink/80">
                <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
                  {item.emoji}
                </span>
                {item.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-gw-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-gw-ink">
                    {item.tag}
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full bg-gw-cream/95 px-3 py-1 font-serif text-sm font-bold text-gw-rust">
                  ${item.price.toFixed(2)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-xl font-bold text-gw-ink">
                  {item.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gw-ink/60">
                  {item.description}
                </p>

                <div className="mt-6 flex gap-3">
                  <Button
                    className="flex-1 bg-gw-rust text-gw-cream hover:bg-gw-rust/90"
                    onClick={() => onAddToCart(item)}
                  >
                    <Plus className="mr-1 h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="border-gw-ink/15 text-gw-ink hover:border-gw-rust hover:text-gw-rust"
                    onClick={() => setDetail(item)}
                  >
                    <Eye className="h-4 w-4" />
                    <span className="sr-only">View Details</span>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog open={!!detail} onOpenChange={(o) => !o && setDetail(null)}>
        <DialogContent className="max-w-lg border-gw-gold/30 bg-gw-cream">
          {detail && (
            <>
              <DialogHeader>
                <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-gw-ink to-gw-ink/80 text-6xl">
                  {detail.emoji}
                </div>
                <DialogTitle className="font-serif text-2xl text-gw-ink">
                  {detail.name}
                </DialogTitle>
                <DialogDescription className="text-gw-ink/60">
                  {detail.description}
                </DialogDescription>
              </DialogHeader>
              <div className="mt-4 flex items-center justify-between border-t border-gw-ink/10 pt-4">
                <span className="font-serif text-2xl font-bold text-gw-rust">
                  ${detail.price.toFixed(2)}
                </span>
                <Button
                  className="bg-gw-rust text-gw-cream hover:bg-gw-rust/90"
                  onClick={() => {
                    onAddToCart(detail);
                    setDetail(null);
                  }}
                >
                  <Plus className="mr-1 h-4 w-4" />
                  Add to Cart
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}