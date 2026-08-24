import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Storefront",
  description:
    "Give Storefront anything you already have about your business. It figures out what you are, what’s missing, and builds from evidence.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full antialiased">
        {/*
          THESIS: Storefront is a Business Twin, not a prompt-to-website toy. The first screen is two paths, not a template picker.
          OWN-WORLD: iOS grouped material — #F5F5F7 ground, white inset plates, SF system type, #0071E3 action, hairline separators, translucent chrome, critically damped springs.
          STORY: A merchant dumps what they have. Storefront reconciles identity, asks only what’s missing, shows a plan, then builds the site from evidence.
          FIRST VIEWPORT: Full-bleed gray canvas, oversized left-aligned title, two large tappable rows. No nav. Primary action is the first row.
          FORM: Apple HIG product UI, user-pinned via apple-design. Seed: emilkowalski/skills apple-design.
          FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
        */}
        {children}
      </body>
    </html>
  );
}
