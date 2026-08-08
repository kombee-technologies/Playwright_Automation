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
    console.log("Clicking 'Standing Orders' in sidebar...");
    await page.click('.navigation-title:has-text("Standing Orders")');
    await page.waitForTimeout(4000);
    
    console.log("Clicking 'Create Standing Order'...");
    // Let's find and click the button
    const createBtn = page.locator('button:has-text("Create Standing Order"), button[data-testid="MyAcStanding-BtnCreate"]');
    await createBtn.click();
    await page.waitForTimeout(3000);
    
    // Fill standing order name
    console.log("Entering name...");
    const nameInput = page.locator('input[placeholder*="Standing Order Name"], input[placeholder*="Name"], input[aria-label*="Name"]');
    await nameInput.fill('tester');
    await page.waitForTimeout(3000);
    
    // Log all elements after filling name
    const elements = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('input, label, button')).map(el => ({
        tagName: el.tagName,
        type: el.type || null,
        text: (el.innerText || el.textContent || "").trim().split('\n')[0],
        id: el.id,
        ariaLabel: el.getAttribute('aria-label'),
        dataTestId: el.getAttribute('data-testid'),
        value: el.getAttribute('value'),
        outerHTML: el.outerHTML.substring(0, 150) + "..."
      }));
    });
    console.log("--- STANDING ORDER CREATION ELEMENTS ---");
    console.log(JSON.stringify(elements, null, 2));

  } catch (error) {
    console.error("Error occurred:", error);
  } finally {
    await browser.close();
  }
})();
