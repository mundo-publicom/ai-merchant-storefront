# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js App Router (TypeScript, Tailwind, Motion, Zustand). Chosen because the MVP is an interactive seven-screen journey with client state, file intake, and a generated site preview — not a static page.

## Users

Primary: owners of local service businesses (plumbers, HVAC, contractors, salons, restaurants) who already exist somewhere online, or who are starting from scratch. They are not web designers. They do not want to fill a 63-field form or pick a hero layout. They want customers to find them and get in touch.

## Product Purpose

Storefront understands a business first, then builds the website.

The merchant gives Storefront anything they already have. Storefront figures out what the business is, what is missing online, asks only what it still needs, creates a verified business profile, makes a plan, then builds the website.

Success: a merchant can dump messy existing information and get a better digital presence with almost no work.

## Positioning

Storefront does not generate websites from prompts. Storefront constructs websites from evidence about real businesses.

When evidence does not exist yet, Storefront helps the owner define it instead of inventing it.

The product is the **Business Twin** — a structured, sourced, confidence-weighted representation of the real business. The website is the first application generated from that twin.

## Mechanism

1. Two paths: existing business (search / URLs / files) or new business (a few facts).
2. Extract, classify, verify — never scrape straight onto a page.
3. Every fact carries value, source, confidence, merchant-verified, last seen.
4. Conflicts are surfaced for the merchant to resolve.
5. Adaptive interview asks only unresolved, high-value *business* questions.
6. A Storefront Plan (goal, findings, site structure, conversions, next actions) precedes generation.
7. Static website is generated from the twin. Merchant edits by changing business facts, not by painting on a canvas.

## Terminology

- **Business Twin** / **BusinessProfile**: the sourced object at the heart of the product.
- **Online Reachability**: how easy it is for customers to find and contact the business. Not an SEO score.
- **Storefront Plan**: the strategy artifact shown before the website is built.
- **Provenance**: source + confidence + verified + last seen on every value.

## MVP Surfaces

Seven screens only: Start → Find/Import (or New) → Processing → Business Profile → Questions → Plan → Website Preview.

## In scope for this build

Business search, URL/Google/social import (demo), file upload, extraction with provenance, conflict detection, merchant confirmation, adaptive interview, reachability, website plan, static generation, QA-backed preview, structured edits.

## Out of scope

CRM, lead management, AI receptionist, SMS, social posting, listing sync, marketplace, payments, complex booking, multi-location, visual editor, multi-page sites, analytics dashboards, advanced SEO tooling.

## Voice

Plain language. Direct labels. Business questions, not website questions. No jargon. No “Step 4 of 11.” Talk about customers, calls, jobs, hours, and missing facts.

## Brand commitments

- User-pinned visual language: Apple Human Interface principles (system type, translucent chrome, springs, press feedback, spatial navigation, reduced motion).
- Demo business for the magical path: **Joe's Plumbing, Miami**.

## Evidence notes

Product truth in this file is taken from the founding product brief (2026-08-24). The Joe's Plumbing profile is **synthetic demonstration data**, labeled as such in the UI where a visitor could mistake it for a real listing.
