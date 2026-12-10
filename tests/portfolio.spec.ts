import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /I turn data into decisions and ideas into products/i },
  { path: "/about", heading: /Curious about the problem/i },
  { path: "/projects", heading: /Selected work, in context/i },
  { path: "/experience", heading: /Work shaped by real problems/i },
  { path: "/autobots", heading: /AutoBots Dev/i },
  { path: "/rantaox", heading: /AutoBots Dev/i },
  { path: "/contact", heading: /Have a project, opportunity or idea in mind/i },
];

for (const page of pages) {
  test(`renders ${page.path}`, async ({ page: browserPage }) => {
    await browserPage.goto(page.path);
    await expect(browserPage.getByRole("heading", { level: 1, name: page.heading })).toBeVisible();
  });
}

test("filters projects by category", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "Business intelligence" }).click();
  await expect(page.getByText("Showing 3 projects")).toBeVisible();
  await expect(page.getByRole("heading", { name: /FNB Botswana - Banking Analytics/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Property Lynk" })).toHaveCount(0);
});

test("mobile navigation opens, marks the current page and closes after navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.click();
  const mobileMenu = page.locator("#mobile-menu");
  await expect(mobileMenu).toBeVisible();
  await expect(mobileMenu.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
  await mobileMenu.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(page.locator("#mobile-menu")).toHaveAttribute("aria-hidden", "true");
});

test("navigation omits the theme control and decorative arrows", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  await expect(page.locator(".theme-toggle")).toHaveCount(0);
  await expect(navigation).not.toContainText("↗");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.locator("#mobile-menu")).not.toContainText("↗");
});
