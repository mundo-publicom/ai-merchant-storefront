"use client";

import { Button, Field, NavBar, Screen, StickyCta } from "@/components/ui";
import { useStore } from "@/lib/store";

const CATEGORIES = [
  "Plumber",
  "HVAC",
  "Electrician",
  "Landscaping",
  "Cleaning",
  "Restaurant",
  "Salon",
  "Other",
];

export function NewBusinessScreen() {
  const { newDraft, setNewDraft, back, beginProcessing } = useStore();
  const ready =
    (newDraft.name.trim() || newDraft.noNameYet) &&
    newDraft.category &&
    newDraft.city.trim() &&
    newDraft.whatTheyDo.trim() &&
    newDraft.contact.trim();

  return (
    <>
      <NavBar onBack={back} />
      <Screen>
        <div className="px-6 pt-2 pb-8">
          <h1 className="title">You’re starting from scratch.</h1>
          <p className="mt-3 max-w-[36ch] text-[17px] leading-6 text-secondary">
            Tell us what you’re building. We’ll define the rest with you — we won’t
            invent it.
          </p>
        </div>
        <div className="flex flex-col gap-5 px-4">
          <Field
            label="Business name"
            value={newDraft.noNameYet ? "" : newDraft.name}
            onChange={(name) => setNewDraft({ name, noNameYet: false })}
            placeholder="I don’t have one yet"
          />
          <label className="flex items-center gap-3 px-1 text-[15px]">
            <input
              type="checkbox"
              checked={newDraft.noNameYet}
              onChange={(e) =>
                setNewDraft({ noNameYet: e.target.checked, name: "" })
              }
              className="h-5 w-5 accent-[#0071e3]"
            />
            I don’t have a name yet
          </label>
          <div>
            <p className="mb-2 px-1 text-[13px] text-secondary">Category</p>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setNewDraft({ category: c })}
                  className={`pressable rounded-full px-4 py-2 text-[15px] ${
                    newDraft.category === c
                      ? "bg-label text-white"
                      : "bg-grouped text-label"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <Field
            label="City / service area"
            value={newDraft.city}
            onChange={(city) => setNewDraft({ city })}
            placeholder="Miami, FL"
          />
          <Field
            label="What do you sell or do?"
            value={newDraft.whatTheyDo}
            onChange={(whatTheyDo) => setNewDraft({ whatTheyDo })}
            placeholder="Emergency plumbing for homes"
          />
          <Field
            label="How should customers contact you?"
            value={newDraft.contact}
            onChange={(contact) => setNewDraft({ contact })}
            placeholder="Phone or email"
          />
        </div>
      </Screen>
      <StickyCta>
        <Button className="w-full" disabled={!ready} onClick={beginProcessing}>
          Build my business profile
        </Button>
      </StickyCta>
    </>
  );
}
