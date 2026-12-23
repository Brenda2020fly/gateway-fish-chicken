import { ShoppingBag, Trash2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import type { MenuItem } from "@/types/menu";

export function CartDrawer({
  open,
  onOpenChange,
  items,
  onRemove,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: MenuItem[];
  onRemove: (index: number) => void;
}) {
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="flex w-full flex-col border-l-gw-gold/30 bg-gw-cream sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-serif text-2xl text-gw-ink">
            <ShoppingBag className="h-5 w-5 text-gw-rust" />
            Your Order
          </SheetTitle>
          <SheetDescription className="text-gw-ink/60">
            {items.length === 0
              ? "Your cart is empty — add something delicious."
              : `${items.length} item${items.length > 1 ? "s" : ""} ready to go.`}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 flex-1 space-y-3 overflow-y-auto pr-1">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gw-ink/15 py-16 text-center">
              <span className="text-5xl">🍽️</span>
              <p className="mt-4 text-sm text-gw-ink/50">
                Nothing here yet. Browse the menu to get started.
              </p>
            </div>
          ) : (
            items.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="flex items-center gap-4 rounded-xl border border-gw-ink/10 bg-white p-4 shadow-sm"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gw-ink text-2xl">
                  {item.emoji}
                </span>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gw-ink">
                    {item.name}
                  </div>
                  <div className="text-sm text-gw-rust">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => onRemove(index)}
                  className="text-gw-ink/40 transition-colors hover:text-gw-rust"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-6 border-t border-gw-ink/10 pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm uppercase tracking-wider text-gw-ink/50">
                Subtotal
              </span>
              <span className="font-serif text-2xl font-bold text-gw-ink">
                ${total.toFixed(2)}
              </span>
            </div>
            <Button
              className="mt-4 w-full bg-gw-rust text-gw-cream hover:bg-gw-rust/90"
              size="lg"
            >
              Checkout
            </Button>
            <p className="mt-3 text-center text-xs text-gw-ink/40">
              Checkout coming soon — call (404) 555-0198 to order now.
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}