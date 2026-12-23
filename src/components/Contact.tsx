import { MapPin, Phone, Mail, Clock } from "lucide-react";

const details = [
  {
    icon: MapPin,
    label: "Visit Us",
    value: "1420 Gateway Boulevard, Atlanta, GA 30310",
  },
  { icon: Phone, label: "Call Us", value: "(404) 555-0198" },
  { icon: Mail, label: "Email", value: "hello@gatewayfishandchicken.com" },
  { icon: Clock, label: "Hours", value: "Daily · 11:00 AM – 10:00 PM" },
];

export function Contact() {
  return (
    <section id="contact" className="bg-gw-cream py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gw-rust">
              Get In Touch
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold text-gw-ink sm:text-5xl">
              Contact
            </h2>
            <p className="mt-4 text-gw-ink/60">
              Questions about catering, large orders, or our daily specials?
              Reach out — we&apos;d love to hear from you.
            </p>

            <div className="mt-8 space-y-5">
              {details.map((d) => (
                <div key={d.label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gw-rust/10 text-gw-rust">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-gw-ink/40">
                      {d.label}
                    </div>
                    <div className="mt-0.5 text-sm font-medium text-gw-ink">
                      {d.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-2xl border border-gw-ink/10 bg-white shadow-md">
              <div className="relative h-72 bg-gradient-to-br from-gw-ink to-gw-ink/70">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <MapPin className="h-10 w-10 text-gw-gold" />
                  <p className="mt-3 font-serif text-xl font-bold text-gw-cream">
                    Gateway Fish &amp; Chicken
                  </p>
                  <p className="mt-1 text-sm text-gw-cream/70">
                    1420 Gateway Boulevard · Atlanta, GA
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 divide-x divide-gw-ink/10">
                {[
                  { k: "Dine-In", v: "Open" },
                  { k: "Takeout", v: "Ready" },
                  { k: "Delivery", v: "30 min" },
                ].map((s) => (
                  <div key={s.k} className="p-5 text-center">
                    <div className="font-serif text-lg font-bold text-gw-rust">
                      {s.v}
                    </div>
                    <div className="mt-1 text-xs uppercase tracking-wider text-gw-ink/50">
                      {s.k}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}