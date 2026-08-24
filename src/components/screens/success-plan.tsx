"use client";

import { Button, Group, NavBar, Row, Screen, StickyCta } from "@/components/ui";
import { useStore } from "@/lib/store";
import NumberFlow from "@number-flow/react";
import { useState } from "react";

function Score({
  label,
  value,
}: {
  label: string;
  value: number | null;
}) {
  return (
    <Row>
      <span className="flex-1">{label}</span>
      <span className="site-num tabular-nums text-secondary">
        {value === null ? "Not configured" : (
          <>
            <NumberFlow value={value} />
            /100
          </>
        )}
      </span>
    </Row>
  );
}

export function SuccessPlanScreen() {
  const { twin, answers, goTo, back, setGenerating } = useStore();
  const [building, setBuilding] = useState(false);
  if (!twin) return null;
  const r = twin.reachability;

  return (
    <>
      <NavBar onBack={back} />
      <Screen>
        <div className="px-6 pt-2 pb-6">
          <h1 className="title">Your Storefront Plan</h1>
          <p className="mt-4 max-w-[40ch] text-[19px] leading-[1.35] tracking-[-0.015em]">
            {twin.sitePlan.goal}
          </p>
        </div>

        <Group header="What we found">
          {twin.sitePlan.findings.map((f, i) => (
            <Row key={f} last={i === twin.sitePlan.findings.length - 1}>
              <span className="text-[15px] leading-5">{f}</span>
            </Row>
          ))}
        </Group>

        <div className="mt-8">
          <Group header="Recommended website">
            {twin.sitePlan.pages.map((p, i) => (
              <Row key={p.id} last={i === twin.sitePlan.pages.length - 1}>
                <span className="w-5 text-[13px] tabular-nums text-tertiary">
                  {i + 1}
                </span>
                <span>{p.label}</span>
              </Row>
            ))}
          </Group>
        </div>

        <div className="mt-8">
          <Group header="Conversion">
            <Row>
              <span className="flex-1 text-secondary">Primary</span>
              <span className="font-semibold">
                {twin.sitePlan.primaryConversion}
              </span>
            </Row>
            <Row last>
              <span className="flex-1 text-secondary">Secondary</span>
              <span>{twin.sitePlan.secondaryConversion}</span>
            </Row>
          </Group>
        </div>

        <div className="mt-8">
          <Group
            header="Online Reachability"
            footer="How easy it is for customers to find you and get in touch — not an SEO score."
          >
            <Score label="Website" value={r.website} />
            <Score label="Google Profile" value={r.googleProfile} />
            <Score label="Business Details" value={r.businessDetails} />
            <Score label="Contactability" value={r.contactability} />
            <Score label="Trust / Reviews" value={r.trust} />
            <Score label="Booking" value={r.booking} />
            <Score label="AI Discoverability" value={r.aiDiscoverability} />
          </Group>
        </div>

        <div className="mt-8">
          <Group header="Biggest opportunities">
            {twin.sitePlan.opportunities.map((o, i) => (
              <Row key={o} last={i === twin.sitePlan.opportunities.length - 1}>
                <span className="text-[15px] leading-5">{o}</span>
              </Row>
            ))}
          </Group>
        </div>

        <div className="mt-8">
          <Group header="We’ll use">
            <Row>
              <span>
                {twin.services.length} services
                {twin.reviews.length ? ` · ${twin.reviews.length} reviews` : ""}
                {twin.photos.length ? ` · ${twin.photos.length} photos` : ""}
              </span>
            </Row>
            <Row last>
              <span>
                {answers.wantMoreOf
                  ? `Lead with ${answers.wantMoreOf.toLowerCase()}`
                  : twin.sitePlan.primaryConversion}
              </span>
            </Row>
          </Group>
        </div>

        <div className="mt-8 mb-4">
          <Group header="Recommended next">
            {twin.sitePlan.nextActions.map((a, i) => (
              <Row key={a} last={i === twin.sitePlan.nextActions.length - 1}>
                <span className="w-6 text-secondary">{i + 1}</span>
                <span className="text-[15px] leading-5">{a}</span>
              </Row>
            ))}
          </Group>
        </div>
      </Screen>
      <StickyCta>
        <Button
          className="w-full"
          disabled={building}
          onClick={() => {
            setBuilding(true);
            setGenerating(true);
            window.setTimeout(() => {
              setGenerating(false);
              goTo("preview");
            }, 900);
          }}
        >
          {building ? "Building from the twin…" : "Build my website"}
        </Button>
      </StickyCta>
    </>
  );
}
