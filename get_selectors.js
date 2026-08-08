import { chromium } from '@playwright/test';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    console.log("Navigating to home page...");
    await page.goto('https://test.servicefoodsonline.kiwi/');
    await page.locator('input[aria-label="Email"]').fill('swapnil.thawre06@gmail.com');
    await page.locator('input[aria-label="Password"]').fill('password');
    await page.locator('button:has-text("SIGN IN")').click();
    
    // Wait for the redirect and account selection to load
    await page.waitForTimeout(5000);
    console.log("Navigated to URL:", page.url());
    
    // Fill search input with '2kent'
    console.log("Searching for '2kent'...");
    await page.locator('[data-testid="acSet-txt-search"]').fill('2kent');
    
    // Wait for client-side filtering to update
    await page.waitForTimeout(4000);
    
    // Extract button elements details after search
    const buttons = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('button, [role="button"], a, .q-item')).map(b => ({
        text: b.innerText || b.textContent,
        id: b.id,
        className: b.className,
        outerHTML: b.outerHTML
      }));
    });
    console.log("--- ELEMENTS FOUND AFTER SEARCH ---");
    console.log(JSON.stringify(buttons, null, 2));

  } catch (error) {
    console.error("Error occurred:", error);
  } finally {
    await browser.close();
  }
})();
