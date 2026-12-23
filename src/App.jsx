import { useState } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Menu } from "@/components/Menu";
import { BookTable } from "@/components/BookTable";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import type { MenuItem } from "@/types/menu";

export default function App() {
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => [...prev, item]);
    setCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gw-cream text-gw-ink">
      <Header cartCount={cart.length} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Menu onAddToCart={addToCart} />
        <BookTable />
        <Contact />
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cart}
        onRemove={removeFromCart}
      />
    </div>
  );
}
