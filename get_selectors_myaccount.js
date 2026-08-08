import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    console.log("Navigating and logging in...");
    await page.goto('https://test.servicefoodsonline.kiwi/');
    await page.locator('input[aria-label="Email"]').fill('swapnil.thawre06@gmail.com');
    await page.locator('input[aria-label="Password"]').fill('password');
    await page.locator('button:has-text("SIGN IN")').click();
    
    await page.waitForTimeout(5000);
    console.log("Selecting test account...");
    await page.locator('[data-testid="acSet-txt-search"]').fill('2kent');
    await page.waitForTimeout(2000);
    await page.locator('[data-testid="acSet-btn-0"]').click();
    
    await page.waitForTimeout(5000);
    console.log("Navigating to My Account...");
    await page.locator('[data-testid="lblMainMenu_myAccount"]').click();
    
    await page.waitForTimeout(5000);
    console.log("On My Account page URL:", page.url());
    
    // Log all elements with text containing 'Users', 'History', or 'Invoice'
    const navElements = await page.evaluate(() => {
      const keywords = ["Users", "History", "Invoice", "Standing"];
      const allElements = Array.from(document.querySelectorAll('a, div, span, li, button'));
      return allElements
        .filter(el => {
          const text = el.innerText || el.textContent || "";
          return keywords.some(kw => text.includes(kw));
        })
        .map(el => ({
          tagName: el.tagName,
          text: (el.innerText || el.textContent || "").trim().split('\n')[0], // first line only
          className: el.className,
          outerHTML: el.outerHTML.substring(0, 150) + "..." // truncated
        }));
    });
    console.log("--- NAVIGATION ELEMENTS FOUND ---");
    console.log(JSON.stringify(navElements, null, 2));

  } catch (error) {
    console.error("Error occurred:", error);
  } finally {
    await browser.close();
  }
})();
