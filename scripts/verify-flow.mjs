import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const out = path.join(__dirname, ".verify");
fs.mkdirSync(out, { recursive: true });

async function run() {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const desktop = await browser.newPage({ viewport: { width: 1280, height: 860 } });
  const mobile = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  await desktop.goto("http://localhost:3000", { waitUntil: "networkidle" });
  const h1 = await desktop.locator("h1").innerText();
  if (!h1.includes("business online")) throw new Error("Start headline missing: " + h1);
  await desktop.screenshot({ path: path.join(out, "01-start-desktop.png"), fullPage: true });

  await mobile.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await mobile.screenshot({ path: path.join(out, "01-start-mobile.png"), fullPage: true });

  await desktop.getByRole("button", { name: /already have a business/i }).click();
  await desktop.getByPlaceholder(/Joe/i).waitFor();
  await desktop.screenshot({ path: path.join(out, "02-find.png"), fullPage: true });

  await desktop.getByRole("button", { name: /Try Joe/i }).click();
  await desktop.getByText("Joe's Plumbing").first().waitFor();
  await desktop.getByRole("button", { name: /Joe’s Plumbing|Joe's Plumbing/i }).first().click();
  await desktop.getByRole("button", { name: /Use sample/i }).click();
  await desktop.getByRole("button", { name: /Yes, that’s/i }).click();

  await desktop.getByText(/learning about/i).waitFor();
  await desktop.waitForTimeout(1200);
  await desktop.screenshot({ path: path.join(out, "03-processing.png"), fullPage: true });
  await desktop.getByRole("button", { name: /Review what we found/i }).waitFor({ timeout: 15000 });
  await desktop.getByRole("button", { name: /Review what we found/i }).click();

  await desktop.getByText(/complete/i).waitFor();
  await desktop.screenshot({ path: path.join(out, "04-profile.png"), fullPage: true });
  await desktop.getByRole("button", { name: /Fix/i }).click();

  await desktop.getByText(/still need/i).waitFor();
  await desktop.getByRole("button", { name: /Emergency calls/i }).click();
  await desktop.getByRole("button", { name: /^Continue$/i }).click();
  await desktop.getByRole("button", { name: /All of Miami-Dade/i }).click();
  await desktop.getByRole("button", { name: /^Continue$/i }).click();
  await desktop.getByRole("button", { name: /Call now/i }).click();
  await desktop.getByRole("button", { name: /^Continue$/i }).click();
  await desktop.getByRole("button", { name: /Yes — we’ll take the call/i }).click();
  await desktop.getByRole("button", { name: /^Continue$/i }).click();
  await desktop.locator("textarea").fill("Same-day arrival and a price before we open a wall.");
  await desktop.getByRole("button", { name: /See the plan/i }).click();

  await desktop.getByText(/Storefront Plan/i).waitFor();
  await desktop.screenshot({ path: path.join(out, "05-plan.png"), fullPage: true });
  await desktop.getByRole("button", { name: /Build my website/i }).click();

  await desktop.getByText(/Built from the twin/i).waitFor({ timeout: 8000 });
  await desktop.waitForTimeout(500);
  await desktop.screenshot({ path: path.join(out, "06-preview-desktop.png"), fullPage: true });

  await mobile.getByRole("button", { name: /already have a business/i }).click();
  await mobile.getByRole("button", { name: /Try Joe/i }).click();
  await mobile.getByText("Joe's Plumbing").first().waitFor();
  await mobile.screenshot({ path: path.join(out, "02-find-mobile.png"), fullPage: true });

  console.log("OK", h1);
  await browser.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
