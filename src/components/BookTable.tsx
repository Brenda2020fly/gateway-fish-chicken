import { useState } from "react";
import { CalendarCheck, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function BookTable() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });

  const update = (key: string, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <section id="book" className="relative bg-gw-ink py-24">
      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-gradient-to-br from-gw-gold via-transparent to-gw-rust" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gw-gold">
            Reservations
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gw-cream sm:text-5xl">
            Book A Table
          </h2>
          <p className="mt-4 max-w-md text-gw-cream/70">
            Reserve your spot for dinner service. We hold tables for 15 minutes
            past your booking time — call us if you&apos;re running late.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Walk-ins welcome, reservations recommended",
              "Private dining available for groups of 10+",
              "Open daily · 11:00 AM – 10:00 PM",
            ].map((t) => (
              <div key={t} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gw-gold/20 text-gw-gold">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-gw-cream/80">{t}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-gw-gold/20 bg-gw-cream p-8 shadow-2xl">
          {submitted ? (
            <div className="flex flex-col items-center py-12 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gw-rust/10 text-gw-rust">
                <Check className="h-8 w-8" />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-bold text-gw-ink">
                Table Requested!
              </h3>
              <p className="mt-2 text-sm text-gw-ink/60">
                Thanks {form.name || "friend"} — we&apos;ll confirm your booking
                shortly.
              </p>
              <Button
                variant="outline"
                className="mt-6 border-gw-ink/15"
                onClick={() => setSubmitted(false)}
              >
                Book Another
              </Button>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    required
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => update("date", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => update("time", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Guests</Label>
                <Select
                  value={form.guests}
                  onValueChange={(v) => update("guests", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select guests" />
                  </SelectTrigger>
                  <SelectContent>
                    {["1", "2", "3", "4", "5", "6", "8", "10+"].map((g) => (
                      <SelectItem key={g} value={g}>
                        {g} {g === "1" ? "guest" : "guests"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-gw-rust text-gw-cream hover:bg-gw-rust/90"
                size="lg"
              >
                <CalendarCheck className="mr-2 h-5 w-5" />
                Reserve My Table
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}