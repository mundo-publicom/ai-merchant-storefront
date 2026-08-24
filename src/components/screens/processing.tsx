"use client";

import { Button, CheckGlyph, NavBar, Screen, StickyCta } from "@/components/ui";
import { isPriceList } from "@/lib/demo";
import { useStore } from "@/lib/store";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

type Step = { text: string; warn?: boolean; extra?: string };

export function ProcessingScreen() {
  const { twin, files, path, goTo, back } = useStore();
  const reduce = useReducedMotion();
  const steps = useMemo<Step[]>(() => {
    if (!twin) return [];
    if (path === "new") {
      return [
        { text: `Saved ${twin.identity.businessName.value}` },
        { text: `Set category: ${twin.identity.category.value}` },
        { text: twin.serviceArea.cities[0] ? `Service area: ${twin.serviceArea.cities[0].value}` : "No city yet", warn: !twin.serviceArea.cities.length },
        { text: "No public listings to import — as expected" },
        { text: "Ready to ask only what’s missing" },
      ];
    }
    const price = files.some(isPriceList);
    const list: Step[] = [
      { text: "Found Google profile", extra: "4.8 stars · 137 reviews" },
      { text: "Crawled website", extra: "26 pages analyzed" },
      { text: "Found 14 services" },
      { text: "Imported 38 photos" },
      { text: "Found 137 reviews" },
      { text: "Found Facebook" },
      { text: "Found business hours" },
      { text: "Found conflicting Saturday hours", warn: true },
    ];
    if (price) {
      list.push({
        text: "Read 2026-price-list.pdf",
        extra: "11 additional prices · 3 services not on your website",
      });
    }
    return list;
  }, [twin, files, path]);

  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (steps.length === 0) return;
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= steps.length) {
          window.clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, reduce ? 80 : 520);
    return () => window.clearInterval(id);
  }, [steps.length, reduce]);

  const done = shown >= steps.length && steps.length > 0;
  const name = twin?.identity.businessName.value ?? "your business";

  return (
    <>
      <NavBar onBack={back} />
      <Screen className="px-6 pt-4">
      <h1 className="title">
        {path === "new" ? "Defining" : "We’re learning about"} {name}…
      </h1>
      <p className="mt-3 text-[17px] text-secondary">
        Discover, then understand, then decide what’s safe to publish.
      </p>
      <ul className="mt-10 space-y-0">
        <AnimatePresence>
          {steps.slice(0, shown).map((step, i) => (
            <motion.li
              key={step.text}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="flex gap-3 py-2.5"
            >
              <CheckGlyph warn={step.warn} />
              <span>
                <span className="block text-[17px] tracking-[-0.01em]">
                  {step.text}
                </span>
                {step.extra ? (
                  <span className="block text-[13px] text-secondary">{step.extra}</span>
                ) : null}
              </span>
              <span className="sr-only">Step {i + 1}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {done ? (
        <StickyCta>
          <Button className="w-full" onClick={() => goTo("profile")}>
            Review what we found
          </Button>
        </StickyCta>
      ) : null}
      </Screen>
    </>
  );
}
