import { expect, test, type Page } from "@playwright/test"

const GA_SCRIPT = "https://www.googletagmanager.com/gtag/js**"

async function stubGoogle(page: Page): Promise<string[]> {
  const requests: string[] = []
  await page.route(GA_SCRIPT, async (route) => {
    requests.push(route.request().url())
    await route.fulfill({ contentType: "text/javascript", body: "" })
  })
  return requests
}

const banner = (page: Page) => page.locator("[data-cookie-banner]")

test.describe("cookie banner and GA4 consent", () => {
  test("first visit shows the banner and loads nothing from Google", async ({
    page,
  }) => {
    const requests = await stubGoogle(page)
    await page.goto("/")

    await expect(banner(page)).toBeVisible()
    await expect(
      banner(page).getByRole("heading", {
        name: "Diese Website verwendet Cookies",
      }),
    ).toBeVisible()
    await expect(
      banner(page).getByRole("link", { name: "Datenschutzerklärung" }),
    ).toHaveAttribute("href", "/datenschutz")
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0)
    expect(requests).toEqual([])
  })

  test("Ablehnen hides the banner, stores the choice, loads nothing", async ({
    page,
  }) => {
    const requests = await stubGoogle(page)
    await page.goto("/")
    await banner(page).getByRole("button", { name: "Ablehnen" }).click()
    await expect(banner(page)).toBeHidden()

    await page.reload()
    await expect(banner(page)).toBeHidden()
    expect(
      await page.evaluate(() => localStorage.getItem("cookie-consent")),
    ).toBe("declined")
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0)
    expect(requests).toEqual([])
  })

  test("Einverstanden loads gtag.js, also after a reload", async ({ page }) => {
    const requests = await stubGoogle(page)
    await page.goto("/")
    await banner(page).getByRole("button", { name: "Einverstanden" }).click()
    await expect(banner(page)).toBeHidden()
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(1)
    await expect.poll(() => requests.length).toBe(1)
    expect(requests[0]).toContain("G-PLJ6KQZP6E")

    await page.reload()
    await expect(banner(page)).toBeHidden()
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(1)
  })

  test("accepted: mailto, tel and WhatsApp clicks and form success push GA events", async ({
    page,
  }) => {
    await stubGoogle(page)
    await page.goto("/")
    await banner(page).getByRole("button", { name: "Einverstanden" }).click()

    await page.evaluate(() => {
      for (const href of [
        "mailto:test@example.com",
        "tel:+41000000000",
        "https://wa.me/41000000000",
      ]) {
        const a = document.createElement("a")
        a.href = href
        a.textContent = href
        a.addEventListener("click", (e) => e.preventDefault())
        a.setAttribute("data-test-link", "1")
        document.body.append(a)
        a.click()
      }
      document.dispatchEvent(
        new CustomEvent("site:track", {
          detail: { name: "form_success", params: { form_type: "contact" } },
        }),
      )
    })
    const events = await page.evaluate(() =>
      (window as unknown as { dataLayer: unknown[] }).dataLayer
        .map((entry) => Array.from(entry as ArrayLike<unknown>))
        .filter((entry) => entry[0] === "event")
        .map((entry) => entry[1]),
    )
    expect(events).toEqual([
      "click_email",
      "click_phone",
      "click_whatsapp",
      "form_success",
    ])
  })

  test("declined: clicks and form success push no events", async ({ page }) => {
    await stubGoogle(page)
    await page.goto("/")
    await banner(page).getByRole("button", { name: "Ablehnen" }).click()
    await page.evaluate(() => {
      document.dispatchEvent(
        new CustomEvent("site:track", {
          detail: { name: "form_success", params: {} },
        }),
      )
    })
    const events = await page.evaluate(() =>
      (window as unknown as { dataLayer: unknown[] }).dataLayer
        .map((entry) => Array.from(entry as ArrayLike<unknown>))
        .filter((entry) => entry[0] === "event"),
    )
    expect(events).toEqual([])
  })

  test("footer has Datenschutz link and Cookie-Einstellungen reopens the banner", async ({
    page,
  }) => {
    await page.goto("/")
    await banner(page).getByRole("button", { name: "Ablehnen" }).click()
    await expect(banner(page)).toBeHidden()

    const footer = page.locator("footer")
    await expect(
      footer.getByRole("link", { name: "Datenschutz" }),
    ).toHaveAttribute("href", "/datenschutz")
    await footer.getByRole("button", { name: "Cookie-Einstellungen" }).click()
    await expect(banner(page)).toBeVisible()
  })

  test("/datenschutz renders the privacy policy", async ({ page }) => {
    const res = await page.goto("/datenschutz")
    expect(res?.status()).toBe(200)
    await expect(
      page.getByRole("heading", { level: 1, name: "Datenschutzerklärung" }),
    ).toBeVisible()
    await expect(page.getByText("Google Analytics").first()).toBeVisible()
  })
})
