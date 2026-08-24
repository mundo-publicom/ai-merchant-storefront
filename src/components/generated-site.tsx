"use client";

import { cn } from "@/lib/cn";
import { useStore } from "@/lib/store";
import { Phone, Star } from "lucide-react";

const HERO_COPY = {
  emergency: {
    kicker: "Miami residential plumbing",
    title: "A burst pipe at 11pm shouldn’t wait until morning.",
    body: "Residential plumbing for Miami homes. Call now — we’ll tell you if we can come tonight.",
  },
  drain: {
    kicker: "Most requested in Miami",
    title: "The drain is slow. We’ll tell you why before we open a wall.",
    body: "Camera inspection and hydro jetting, priced before we start.",
  },
  "water-heater": {
    kicker: "Same-week water heaters",
    title: "No hot water. That’s the whole job.",
    body: "Tank and tankless repair and replacement for Miami homes.",
  },
  general: {
    kicker: "Local service",
    title: "Tell people what you do. Then make it easy to call.",
    body: "This site is built from what you told Storefront — not from invented claims.",
  },
};

export function GeneratedSite() {
  const { twin, answers, emphasis, hiddenServiceIds, heroPhotoIndex } = useStore();
  if (!twin) return null;

  const name = twin.identity.businessName.value;
  const phone = twin.contact.phones[0]?.value ?? answers.differentiator;
  const copy = HERO_COPY[emphasis];
  const photo = twin.photos[heroPhotoIndex] ?? twin.photos[0];
  const services = twin.services.filter((s) => !hiddenServiceIds.includes(s.id));
  const lead =
    answers.conversion === "request"
      ? "Request service"
      : answers.conversion === "book"
        ? "Book"
        : "Call now";
  const areas = twin.serviceArea.cities.map((c) => c.value);
  const emergencyOn = answers.emergency === "yes" || emphasis === "emergency";
  const saturday = twin.hours.saturday.value;

  return (
    <div className="site min-h-full bg-[#071526] text-[#f4f1ea]">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-[#071526]/80 px-5 py-3 backdrop-blur-xl">
        <p className="text-[15px] font-semibold tracking-[-0.02em]">{name}</p>
        {phone ? (
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="pressable inline-flex h-9 items-center gap-1.5 rounded-full bg-[#e85d04] px-3.5 text-[13px] font-semibold text-white"
          >
            <Phone className="h-3.5 w-3.5" />
            {phone}
          </a>
        ) : (
          <span className="text-[13px] text-white/60">{lead}</span>
        )}
      </header>

      <section className="relative overflow-hidden">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.src}
            alt={photo.alt}
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#1c4b73,transparent_45%),radial-gradient(circle_at_80%_80%,#e85d04,transparent_40%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#071526] via-[#071526]/70 to-[#071526]/30" />
        <div className="relative px-5 pb-14 pt-16">
          <p className="text-[13px] font-medium tracking-[0.02em] text-[#f4c9a5]">
            {twin.path === "new"
              ? `${twin.identity.category.value}${areas[0] ? ` · ${areas[0]}` : ""}`
              : copy.kicker}
          </p>
          <h1 className="mt-3 max-w-[16ch] text-[40px] font-semibold leading-[1.05] tracking-[-0.035em]">
            {twin.path === "new"
              ? twin.identity.description.value || copy.title
              : copy.title}
          </h1>
          <p className="mt-4 max-w-[36ch] text-[17px] leading-6 text-white/75">
            {twin.path === "new"
              ? "Every line on this page came from you. Nothing was invented to look busy."
              : copy.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="pressable inline-flex h-12 items-center rounded-full bg-[#e85d04] px-6 text-[17px] font-semibold text-white"
              >
                {lead === "Call now" ? `Call ${phone}` : lead}
              </a>
            ) : (
              <span className="inline-flex h-12 items-center rounded-full bg-[#e85d04] px-6 text-[17px] font-semibold">
                {lead}
              </span>
            )}
            <a
              href="#request"
              className="pressable inline-flex h-12 items-center rounded-full bg-white/10 px-6 text-[17px] font-semibold"
            >
              {twin.sitePlan.secondaryConversion}
            </a>
          </div>
          {twin.path === "existing" ? (
            <p className="mt-6 flex items-center gap-1.5 text-[13px] text-white/70">
              <Star className="h-3.5 w-3.5 fill-[#ffb703] text-[#ffb703]" />
              4.8 · 137 Google reviews
            </p>
          ) : twin.reviews.length > 0 ? (
            <p className="mt-6 flex items-center gap-1.5 text-[13px] text-white/70">
              <Star className="h-3.5 w-3.5 fill-[#ffb703] text-[#ffb703]" />
              {twin.reviews.length} reviews
            </p>
          ) : null}
        </div>
      </section>

      {emergencyOn ? (
        <section className="border-y border-white/10 bg-[#e85d04] px-5 py-8 text-white">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">
            Emergency plumbing
          </h2>
          <p className="mt-2 max-w-[40ch] text-[16px] leading-6 text-white/90">
            {answers.emergency === "yes"
              ? "After-hours calls are accepted. We’ll tell you if we can come tonight — we will not promise a 60-minute guarantee unless you confirm it."
              : "If this is a burst pipe, overflowing fixture, or no water, call the number above. Confirm after-hours handling before we put 24/7 on the page."}
          </p>
        </section>
      ) : null}

      <section className="px-5 py-12">
        <h2 className="text-[28px] font-semibold tracking-[-0.03em]">
          Most requested
        </h2>
        <p className="mt-2 text-[15px] text-white/60">
          {answers.wantMoreOf
            ? `You asked us to lead with ${answers.wantMoreOf.toLowerCase()}.`
            : "From your listings, files, and what you confirmed."}
        </p>
        <ul className="mt-6 divide-y divide-white/10">
          {services.slice(0, 8).map((s) => (
            <li key={s.id} className="flex items-baseline justify-between gap-4 py-3">
              <span>
                <span className="block text-[17px]">{s.name}</span>
                {s.description ? (
                  <span className="block text-[13px] text-white/50">
                    {s.description}
                  </span>
                ) : null}
              </span>
              <span className="shrink-0 text-[15px] text-[#f4c9a5]">
                {s.price ?? ""}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 py-4">
        <h2 className="text-[28px] font-semibold tracking-[-0.03em]">
          Why {name}
        </h2>
        <p className="mt-3 max-w-[42ch] text-[16px] leading-6 text-white/70">
          {answers.differentiator ||
            twin.identity.description.value ||
            "We’ll put the difference here when you tell us. We won’t write a slogan for you."}
        </p>
        <ul className="mt-6 grid gap-3 text-[15px] text-white/80">
          {twin.credentials.map((c) => (
            <li key={c.value ?? "c"}>{c.value}</li>
          ))}
          <li>
            {twin.hours.weekday.value !== "Not set"
              ? `Weekdays ${twin.hours.weekday.value}`
              : "Hours not set"}
            {saturday && saturday !== "Not set" ? ` · Saturday ${saturday}` : ""}
          </li>
          {twin.hours.sunday.value && twin.hours.sunday.value !== "Not set" ? (
            <li>Sunday {twin.hours.sunday.value}</li>
          ) : null}
        </ul>
      </section>

      {areas.length > 0 ? (
        <section className="px-5 py-12">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">
            Service areas
          </h2>
          <p className="mt-2 text-[15px] text-white/60">
            {answers.importantAreas
              ? `Emphasis: ${answers.importantAreas}.`
              : "ZIP codes are still missing — cities are what we could verify."}
          </p>
          <p className="mt-4 text-[17px] leading-7">{areas.join(" · ")}</p>
        </section>
      ) : null}

      {twin.reviews.length > 0 ? (
        <section className="px-5 py-4">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">
            What customers said
          </h2>
          <ul className="mt-6 space-y-8">
            {twin.reviews.map((r) => (
              <li key={r.author}>
                <p className="text-[18px] leading-7 tracking-[-0.015em]">
                  “{r.quote}”
                </p>
                <p className="mt-2 text-[13px] text-white/50">
                  {r.author} · {r.area} · {r.source}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {twin.faq.length > 0 ? (
        <section className="px-5 py-12">
          <h2 className="text-[28px] font-semibold tracking-[-0.03em]">FAQ</h2>
          <dl className="mt-6 space-y-6">
            {twin.faq.map((f) => (
              <div key={f.q}>
                <dt className="text-[17px] font-medium">{f.q}</dt>
                <dd className="mt-1 text-[15px] text-white/65">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <section id="request" className="px-5 py-12">
        <h2 className="text-[28px] font-semibold tracking-[-0.03em]">Contact</h2>
        <p className={cn("mt-3 text-[20px] font-medium tracking-[-0.02em]")}>
          {phone || twin.contact.emails[0]?.value || "Add a phone number to the twin."}
        </p>
        {twin.contact.address.value ? (
          <p className="mt-2 text-[15px] text-white/60">{twin.contact.address.value}</p>
        ) : null}
        <form
          className="mt-8 space-y-3"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            placeholder="Name"
            className="h-12 w-full rounded-[10px] bg-white/8 px-4 text-[16px] outline-none"
          />
          <input
            placeholder="Phone"
            className="h-12 w-full rounded-[10px] bg-white/8 px-4 text-[16px] outline-none"
          />
          <textarea
            placeholder="What’s going on?"
            rows={3}
            className="w-full rounded-[10px] bg-white/8 px-4 py-3 text-[16px] outline-none"
          />
          <button
            type="submit"
            className="pressable h-12 w-full rounded-full bg-white text-[17px] font-semibold text-[#071526]"
          >
            {twin.sitePlan.secondaryConversion}
          </button>
        </form>
        <p className="mt-6 text-[12px] leading-4 text-white/35">
          Generated from the Business Twin. Claims without merchant verification are
          not published as guarantees.
        </p>
      </section>
    </div>
  );
}
