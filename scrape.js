import playwright from "playwright-extra";
import stealth from "puppeteer-extra-plugin-stealth";

playwright.use(stealth());

export default async function scrape(url, wait = 8, scroll = 3000) {
  const browser = await playwright.chromium.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });

  // Scroll
  await page.evaluate(async (scroll) => {
    await new Promise(resolve => {
      let total = 0;
      const interval = setInterval(() => {
        window.scrollBy(0, 500);
        total += 500;
        if (total >= scroll) {
          clearInterval(interval);
          resolve();
        }
      }, 200);
    });
  }, scroll);

  await page.waitForTimeout(wait * 1000);

  const html = await page.content();
  await browser.close();
  return html;
}
