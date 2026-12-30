import { expect, test } from "@playwright/test";

// Phase 0 gate: demo mode opens without a login.
test("demo mode opens without a login", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the demo" }).click();

  await expect(page).toHaveURL(/\/demo$/);
  await expect(page.getByRole("heading", { level: 1, name: "Saffron Crate" })).toBeVisible();
  await expect(page.getByText("Demo mode.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "The story so far" })).toBeVisible();
});

test("modules show as locked placeholders", async ({ page }) => {
  await page.goto("/demo");
  await page.getByRole("navigation", { name: "Workspace" }).getByRole("link", { name: /Assumption Ledger/ }).click();

  await expect(page).toHaveURL(/\/demo\/ledger$/);
  await expect(page.getByText("Coming in Phase 1")).toBeVisible();
});

test("the signed-in area redirects to sign in", async ({ page }) => {
  await page.goto("/app");
  await expect(page).toHaveURL(/\/login/);
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
});
