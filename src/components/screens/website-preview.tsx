"use client";

import { GeneratedSite } from "@/components/generated-site";
import { Button, Group, NavBar, Row, Sheet } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Emphasis } from "@/lib/types";
import { useState } from "react";

type Edit = "info" | "photo" | "emphasis" | "services" | null;

export function WebsitePreviewScreen() {
  const {
    twin,
    back,
    reset,
    emphasis,
    setEmphasis,
    hiddenServiceIds,
    toggleService,
    heroPhotoIndex,
    setHeroPhotoIndex,
    verifyFact,
  } = useStore();
  const [edit, setEdit] = useState<Edit>(null);
  if (!twin) return null;

  return (
    <div className="flex min-h-full flex-col">
      <NavBar onBack={back} title="Preview" trailing={
        <button type="button" onClick={reset} className="px-3 text-[15px] text-blue">
          Start over
        </button>
      } />

      <div className="mx-auto w-full max-w-5xl flex-1 px-4 pb-36 pt-4">
        <p className="mb-3 px-1 text-[13px] text-secondary">
          Built from the twin — not from a prompt. Change the business, not the layout.
        </p>
        <div className="overflow-hidden rounded-[16px] border border-black/8 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          <div className="flex items-center gap-1.5 border-b border-black/6 bg-[#ececec] px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-3 flex-1 truncate rounded-full bg-white/80 px-3 py-0.5 text-center text-[11px] text-secondary">
              {twin.identity.businessName.value.toLowerCase().replace(/[^a-z0-9]+/g, "")}.storefront
            </span>
          </div>
          <div className="max-h-[min(78vh,900px)] overflow-y-auto">
            <GeneratedSite />
          </div>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40">
        <div className="material-heavy mx-auto max-w-5xl border-t border-black/5 px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="pointer-events-auto flex gap-2 overflow-x-auto pb-1">
            {(
              [
                ["info", "Edit business info"],
                ["photo", "Change photo"],
                ["emphasis", "Change emphasis"],
                ["services", "Services"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setEdit(id)}
                className="pressable shrink-0 rounded-full bg-grouped px-4 py-2.5 text-[14px] font-medium"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Sheet
        open={edit === "info"}
        onClose={() => setEdit(null)}
        title="Business info"
      >
        <Group>
          <Row>
            <span className="flex-1">
              <span className="block text-[13px] text-secondary">Name</span>
              {twin.identity.businessName.value}
            </span>
          </Row>
          <Row>
            <span className="flex-1">
              <span className="block text-[13px] text-secondary">Phone</span>
              {twin.contact.phones[0]?.value ?? "None"}
            </span>
            <button type="button" className="text-blue" onClick={() => verifyFact("phone")}>
              Confirm
            </button>
          </Row>
          <Row last>
            <span className="flex-1">
              <span className="block text-[13px] text-secondary">Saturday</span>
              {twin.hours.saturday.value}
            </span>
          </Row>
        </Group>
        <p className="mt-3 px-4 text-[13px] text-secondary">
          Edits write back to the twin. The page regenerates from that — there is no
          canvas.
        </p>
      </Sheet>

      <Sheet open={edit === "photo"} onClose={() => setEdit(null)} title="Hero photo">
        <div className="grid grid-cols-2 gap-3">
          {twin.photos.length === 0 ? (
            <p className="col-span-2 text-[15px] text-secondary">
              No photos in the twin yet. Add files on the import screen next time.
            </p>
          ) : (
            twin.photos.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setHeroPhotoIndex(i)}
                className={`overflow-hidden rounded-[12px] ${
                  heroPhotoIndex === i ? "ring-2 ring-blue" : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} className="h-28 w-full object-cover" />
                <span className="block px-2 py-1.5 text-left text-[12px] text-secondary">
                  {p.source}
                </span>
              </button>
            ))
          )}
        </div>
      </Sheet>

      <Sheet
        open={edit === "emphasis"}
        onClose={() => setEdit(null)}
        title="What should lead?"
      >
        <Group>
          {(
            [
              ["emergency", "Emergency plumbing"],
              ["drain", "Drain cleaning"],
              ["water-heater", "Water heaters"],
              ["general", "General"],
            ] as [Emphasis, string][]
          ).map(([id, label], i, arr) => (
            <Row
              key={id}
              last={i === arr.length - 1}
              onClick={() => setEmphasis(id)}
            >
              <span className="flex-1">{label}</span>
              {emphasis === id ? <span className="text-blue">On</span> : null}
            </Row>
          ))}
        </Group>
      </Sheet>

      <Sheet open={edit === "services"} onClose={() => setEdit(null)} title="Services">
        <Group>
          {twin.services.map((s, i) => {
            const on = !hiddenServiceIds.includes(s.id);
            return (
              <Row
                key={s.id}
                last={i === twin.services.length - 1}
                onClick={() => toggleService(s.id)}
              >
                <span className="flex-1">
                  <span className="block">{s.name}</span>
                  <span className="text-[13px] text-secondary">
                    {s.price ?? "No price"}
                    {s.fromDocument ? " · from file" : ""}
                  </span>
                </span>
                <span className="text-blue">{on ? "On site" : "Hidden"}</span>
              </Row>
            );
          })}
        </Group>
        <div className="mt-4 px-4">
          <Button className="w-full" variant="secondary" onClick={() => setEdit(null)}>
            Done — the section already updated
          </Button>
        </div>
      </Sheet>
    </div>
  );
}
