import { Button } from "@/components/ui/button";
import { UtensilsCrossed, CalendarCheck, Phone } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        poster="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1920&q=80"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-frying-chicken-in-a-pan-1584/1080p.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-gw-ink via-gw-ink/85 to-gw-ink/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-gw-ink via-transparent to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-20">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-gw-gold/40 bg-gw-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gw-gold">
            Est. 1998 · Southern Kitchen
          </span>

          <h1 className="mt-6 font-serif text-5xl font-bold leading-tight text-gw-cream sm:text-6xl lg:text-7xl">
            Where the South
            <span className="block text-gw-gold">Meets the Sea</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gw-cream/75">
            Hand-battered fish, buttermilk fried chicken, and slow-smoked
            classics — served with warm hospitality at Gateway Fish &amp; Chicken.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-gw-gold text-gw-ink hover:bg-gw-gold/90"
              onClick={() =>
                document.getElementById("book")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <CalendarCheck className="mr-2 h-5 w-5" />
              Book A Table
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gw-cream/40 bg-transparent text-gw-cream hover:bg-gw-cream hover:text-gw-ink"
              onClick={() =>
                document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <UtensilsCrossed className="mr-2 h-5 w-5" />
              Order Food
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="text-gw-cream hover:bg-gw-cream/10 hover:text-gw-gold"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <Phone className="mr-2 h-5 w-5" />
              Contact
            </Button>
          </div>

          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-gw-cream/15 pt-8">
            {[
              { value: "25+", label: "Years Serving" },
              { value: "40+", label: "Menu Favorites" },
              { value: "4.9★", label: "Guest Rating" },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-serif text-3xl font-bold text-gw-gold">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-gw-cream/60">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}