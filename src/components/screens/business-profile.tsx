"use client";

import {
  Button,
  CheckGlyph,
  Group,
  NavBar,
  Row,
  Screen,
  Sheet,
  StickyCta,
} from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Conflict, Provenance } from "@/lib/types";
import NumberFlow from "@number-flow/react";
import { ChevronRight } from "lucide-react";
import { useState } from "react";

function Fact({
  label,
  fact,
  onVerify,
}: {
  label: string;
  fact: Provenance<string | null>;
  onVerify?: () => void;
}) {
  const [open, setOpen] = useState(false);
  if (!fact.value && !fact.needsConfirmation) return null;
  return (
    <>
      <Row onClick={() => setOpen((o) => !o)}>
        <CheckGlyph warn={Boolean(fact.needsConfirmation)} />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] text-secondary">{label}</span>
          <span className="block truncate">
            {fact.value ?? "Needs confirmation"}
          </span>
        </span>
        <ChevronRight
          className={`h-4 w-4 text-tertiary transition-transform duration-200 ${open ? "rotate-90" : ""}`}
        />
      </Row>
      {open ? (
        <div className="space-y-1 bg-fill-tertiary px-4 py-3 text-[13px] text-secondary">
          <p>
            <span className="text-label">Source</span> · {fact.source}
          </p>
          <p>
            <span className="text-label">Confidence</span> · {fact.confidence}
          </p>
          <p>
            <span className="text-label">Merchant verified</span> ·{" "}
            {fact.merchantVerified ? "Yes" : "No"}
          </p>
          <p>
            <span className="text-label">Last seen</span> · {fact.lastSeen}
          </p>
          {onVerify && !fact.merchantVerified ? (
            <button type="button" onClick={onVerify} className="pt-1 text-blue">
              This is correct
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function ConflictBlock({
  conflict,
  onResolve,
}: {
  conflict: Conflict;
  onResolve: (optionId: string) => void;
}) {
  return (
    <div className="px-4 py-4">
      <p className="font-semibold">{conflict.title}</p>
      <p className="mt-1 text-[15px] leading-5 text-secondary">{conflict.detail}</p>
      <div className="mt-3 flex flex-col gap-2">
        {conflict.options.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => onResolve(o.id)}
            className={`pressable rounded-[10px] px-4 py-3 text-left text-[15px] ${
              conflict.resolvedOptionId === o.id
                ? "bg-label text-white"
                : "bg-fill"
            }`}
          >
            <span className="block font-medium">{o.label}</span>
            <span
              className={
                conflict.resolvedOptionId === o.id
                  ? "text-white/70"
                  : "text-secondary"
              }
            >
              {o.source}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function BusinessProfileScreen() {
  const { twin, back, goTo, resolveConflict, verifyFact } = useStore();
  const [sheet, setSheet] = useState(false);
  if (!twin) return null;
  const openConflicts = twin.conflicts.filter((c) => !c.resolvedOptionId).length;
  const attentionCount = twin.attention.length;

  return (
    <>
      <NavBar onBack={back} title="Your Business" />
      <Screen>
        <div className="px-6 pt-4 pb-6">
          <h1 className="title">{twin.identity.businessName.value}</h1>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="site-num text-[56px] font-bold leading-none tracking-[-0.04em]">
              <NumberFlow value={twin.completeness} />
            </span>
            <span className="text-[17px] text-secondary">% complete</span>
          </p>
        </div>

        <Group header="Known">
          {twin.known.map((item, i) => (
            <Row key={item} last={i === twin.known.length - 1}>
              <CheckGlyph />
              <span>{item}</span>
            </Row>
          ))}
        </Group>

        {attentionCount > 0 ? (
          <div className="mt-8">
            <Group header="Needs attention">
              {twin.attention.map((item, i) => (
                <Row
                  key={item.id}
                  last={i === twin.attention.length - 1}
                  onClick={() => setSheet(true)}
                >
                  <CheckGlyph warn />
                  <span className="flex-1">{item.title}</span>
                  <ChevronRight className="h-4 w-4 text-tertiary" />
                </Row>
              ))}
            </Group>
          </div>
        ) : null}

        <div className="mt-8">
          <Group header="Identity">
            <Fact label="Name" fact={twin.identity.businessName} />
            <Fact
              label="Description"
              fact={twin.identity.description}
              onVerify={() => verifyFact("description")}
            />
            <Fact label="Category" fact={twin.identity.category} />
            <Fact
              label="License"
              fact={
                twin.credentials[0] ?? {
                  value: null,
                  source: "Not found",
                  confidence: "low",
                  merchantVerified: false,
                  lastSeen: "",
                  needsConfirmation: true,
                }
              }
              onVerify={() => verifyFact("license")}
            />
          </Group>
        </div>

        <div className="mt-8">
          <Group header="Contact">
            {twin.contact.phones.map((p) => (
              <Fact
                key={p.value}
                label="Phone"
                fact={p}
                onVerify={() => verifyFact("phone")}
              />
            ))}
            {twin.contact.emails.map((p) => (
              <Fact key={p.value} label="Email" fact={p} />
            ))}
            <Fact label="Website" fact={twin.contact.website} />
            <Fact label="Address" fact={twin.contact.address} />
          </Group>
        </div>

        <div className="mt-8">
          <Group header="Hours">
            <Fact label="Weekdays" fact={twin.hours.weekday} />
            <Fact label="Saturday" fact={twin.hours.saturday} />
            <Fact label="Sunday" fact={twin.hours.sunday} />
            <Fact label="Emergency" fact={twin.hours.emergency} />
          </Group>
        </div>

        <div className="mt-8">
          <Group
            header="Services"
            footer={
              twin.services.some((s) => s.fromDocument)
                ? `Including ${twin.services.filter((s) => s.fromDocument).length} found only in your files.`
                : undefined
            }
          >
            {twin.services.slice(0, 8).map((s, i) => (
              <Row key={s.id} last={i === Math.min(7, twin.services.length - 1)}>
                <span className="flex-1">
                  <span className="block">{s.name}</span>
                  <span className="text-[13px] text-secondary">
                    {s.price ?? "No price"}
                    {s.fromDocument ? " · from file" : ""}
                    {!s.onWebsite ? " · not on website" : ""}
                  </span>
                </span>
              </Row>
            ))}
            {twin.services.length > 8 ? (
              <Row last>
                <span className="text-secondary">
                  +{twin.services.length - 8} more
                </span>
              </Row>
            ) : null}
          </Group>
        </div>
      </Screen>
      <StickyCta>
        <Button className="w-full" onClick={() => goTo("questions")}>
          {attentionCount
            ? `Fix ${attentionCount} thing${attentionCount === 1 ? "" : "s"} before we build`
            : "Continue"}
        </Button>
      </StickyCta>
      <Sheet
        open={sheet}
        onClose={() => setSheet(false)}
        title={openConflicts ? "Which is correct?" : "Needs attention"}
      >
        {twin.conflicts.map((c) => (
          <ConflictBlock
            key={c.id}
            conflict={c}
            onResolve={(id) => resolveConflict(c.id, id)}
          />
        ))}
        {twin.claims
          .filter((c) => c.status === "possible")
          .map((c) => (
            <div key={c.id} className="px-4 py-4">
              <p className="font-semibold">Possible claim</p>
              <p className="mt-1 text-[15px] text-secondary">“{c.text}”</p>
              <p className="mt-2 text-[13px] text-tertiary">{c.source}</p>
              <p className="mt-3 text-[15px]">
                Is that still accurate? We’ll ask on the next screen — we will not
                publish it as a guarantee until you say so.
              </p>
            </div>
          ))}
      </Sheet>
    </>
  );
}
