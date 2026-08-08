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
    console.log("On My Account, switching account to Odette...");
    await page.locator('[data-testid="LblSwitchCust"]').click();
    await page.locator('[data-testid="acSet-txt-search"]').fill('odette');
    await page.waitForTimeout(2000);
    await page.click('button:has-text("ODETTES EATERY")');
    
    await page.waitForTimeout(5000);
    console.log("Clicking 'Invoice & Credit' in sidebar...");
    await page.click('.navigation-title:has-text("Invoice & Credit")');
    await page.waitForTimeout(4000);
    
    console.log("Filtering invoices...");
    await page.locator('[data-testid="MyAcDt-From"]').fill('11-May-2021');
    await page.locator('[data-testid="MyAcDt-To"]').fill('07-Aug-2026');
    await page.click('button:has-text("GO")');
    
    await page.waitForTimeout(6000);
    console.log("Invoices filtered. URL is:", page.url());
    
    // Print all text nodes on the page that could be the message
    const texts = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('div, span, p, td'))
        .map(el => (el.innerText || el.textContent || "").trim())
        .filter(txt => txt.length > 5 && (txt.includes("results") || txt.includes("matching") || txt.includes("no") || txt.includes("invoices") || txt.includes("display") || txt.includes("No")));
    });
    console.log("--- VISIBLE TEXTS ON INVOICE PAGE ---");
    console.log(JSON.stringify([...new Set(texts)], null, 2));

  } catch (error) {
    console.error("Error occurred:", error);
  } finally {
    await browser.close();
  }
})();
