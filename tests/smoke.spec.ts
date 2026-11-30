import { expect, test } from "@playwright/test";

test("home, language and selected work are navigable", async ({ page }) => {
  const errors: string[] = [];
  page.on(
    "console",
    (message) => message.type() === "error" && errors.push(message.text()),
  );
  await page.goto("es/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Darío");
  await expect(page.locator(".project-index-list a")).toHaveCount(11);
  await expect(page.locator("body")).not.toContainText(/[←→↑↓↗↘↖↙]/);
  await expect(page.locator(".featured-card")).toHaveCount(6);
  await expect(page.locator(".featured-card").first()).toHaveAttribute(
    "id",
    "p010",
  );
  await expect(page.locator(".project-row-details")).toHaveCount(4);
  const firstProfessionalProject = page.locator(".project-row-details").first();
  await firstProfessionalProject.locator("summary").click();
  await expect(firstProfessionalProject).toHaveAttribute("open", "");
  await expect(
    firstProfessionalProject.getByText("Trabajo realizado", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".project-areas, .specialties")).toHaveCount(0);
  await expect(page.locator("body")).not.toContainText(/CV|Currículum/);
  expect(
    await page.locator(".project-index-list a").evaluateAll((links) =>
      links.every((link) => {
        const id = new URL((link as HTMLAnchorElement).href).hash.slice(1);
        return id && document.getElementById(id);
      }),
    ),
  ).toBeTruthy();
  await page.getByRole("link", { name: "Ver proyectos" }).click();
  await expect(page).toHaveURL(/\/es\/#projects$/);
  const firstProjectLink = page.locator(".project-index-list a").first();
  await firstProjectLink.focus();
  await page.keyboard.press("Tab");
  const keyboardFocusedLink = page.locator(".project-index-list a").nth(1);
  await expect(keyboardFocusedLink).toBeFocused();
  expect(
    await keyboardFocusedLink.evaluate(
      (link) => getComputedStyle(link).outlineStyle !== "none",
    ),
  ).toBeTruthy();
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(
    page.getByText("Featured projects", { exact: true }),
  ).toBeVisible();
  await expect(page.locator(".project-index-list a")).toHaveCount(11);
  await expect(
    page.getByText("Professional projects", { exact: true }),
  ).toBeVisible();
  await expect(page.locator("body")).not.toContainText("24.8k");
  expect(errors).toEqual([]);
});

for (const code of ["p001", "p002", "p003", "p004", "p009", "p010"]) {
  test(`${code} case study and print routes respond`, async ({
    page,
    request,
  }) => {
    await page.goto(`es/work/${code}/`);
    await expect(page.locator("main.case-study h1")).toBeVisible();
    await expect(page.locator(".back-link")).toHaveAttribute(
      "href",
      /\/es\/#projects$/,
    );
    await expect(
      page.getByText("Implementación técnica", { exact: true }),
    ).toBeVisible();
    await expect(page.locator("body")).not.toContainText(
      "Límites de publicación",
    );
    await expect(page.locator("body")).not.toContainText("Internal safe");
    if (code === "p009" || code === "p010") {
      await expect(page.locator("#validation-title")).toBeVisible();
      await expect(page.locator(".case-validation > div")).toHaveCount(2);
    }
    if (code === "p010") {
      await expect(page.locator(".case-repository-link")).toHaveAttribute(
        "href",
        "https://bluemonkeyrobotics.com/",
      );
      await expect(page.locator("main img")).toHaveCount(0);
    }
    if (code === "p001")
      await expect(page.locator(".case-gallery img")).toHaveCount(2);
    if (code === "p003")
      await expect(
        page.getByRole("link", {
          name: "Código y documentación en GitHub",
        }),
      ).toHaveAttribute(
        "href",
        "https://github.com/DarioJauregui/project-MetroScenarioStudio",
      );
    expect((await request.get(`es/print/`)).ok()).toBeTruthy();
    expect((await request.get(`en/print/`)).ok()).toBeTruthy();
  });
}

test("PDF downloads and 404 are present", async ({ request }) => {
  for (const file of ["portfolio-es", "portfolio-en"]) {
    const response = await request.get(`downloads/dario-jauregui-${file}.pdf`);
    expect(response.ok(), file).toBeTruthy();
    expect((await response.body()).byteLength).toBeGreaterThan(10_000);
  }
  for (const route of [
    "es/cv/",
    "en/cv/",
    "downloads/dario-jauregui-cv-es.pdf",
    "downloads/dario-jauregui-cv-en.pdf",
  ])
    expect((await request.get(route)).status(), route).toBe(404);
  expect((await request.get("missing-route/")).status()).toBe(404);
});
