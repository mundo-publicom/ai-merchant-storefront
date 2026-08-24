"use client";

import { useStore } from "@/lib/store";
import { Building2, ChevronRight, Plus } from "lucide-react";

export function StartScreen() {
  const { setPath, goTo } = useStore();

  return (
    <div className="mx-auto flex min-h-full max-w-3xl flex-col justify-between px-6 pt-[min(18vh,9rem)] pb-10">
      <div>
        <h1 className="display max-w-[11ch]">Let’s build your business online.</h1>
        <p className="mt-6 max-w-[34ch] text-[19px] leading-[1.35] tracking-[-0.015em] text-secondary">
          Give Storefront what you already have. It figures out who you are, what’s
          missing, and what to build.
        </p>
      </div>

      <div className="mt-16">
        <div className="overflow-hidden rounded-[14px] bg-grouped">
          <button
            type="button"
            className="row-hover pressable relative flex w-full items-center gap-4 px-5 py-5 text-left after:absolute after:right-0 after:bottom-0 after:left-5 after:h-px after:bg-[var(--separator)]"
            onClick={() => {
              setPath("existing");
              goTo("find");
            }}
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0071e3]/10 text-blue">
              <Building2 className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="flex-1">
              <span className="block text-[19px] font-semibold tracking-[-0.02em]">
                I already have a business
              </span>
              <span className="mt-0.5 block text-[15px] leading-5 text-secondary">
                Search, paste a URL, or add files
              </span>
            </span>
            <ChevronRight className="h-5 w-5 text-tertiary" strokeWidth={2} />
          </button>
          <button
            type="button"
            className="row-hover pressable flex w-full items-center gap-4 px-5 py-5 text-left"
            onClick={() => {
              setPath("new");
              goTo("new-business");
            }}
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#34c759]/15 text-[#248a3d]">
              <Plus className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="flex-1">
              <span className="block text-[19px] font-semibold tracking-[-0.02em]">
                I’m starting a new business
              </span>
              <span className="mt-0.5 block text-[15px] leading-5 text-secondary">
                Tell us what you’re building
              </span>
            </span>
            <ChevronRight className="h-5 w-5 text-tertiary" strokeWidth={2} />
          </button>
        </div>
        <p className="mt-8 max-w-[42ch] text-[13px] leading-5 text-tertiary">
          Storefront does not generate websites from prompts. It constructs them from
          evidence about real businesses.
        </p>
      </div>
    </div>
  );
}
