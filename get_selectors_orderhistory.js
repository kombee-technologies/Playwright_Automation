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
    console.log("Clicking 'Order History' in sidebar...");
    await page.click('.navigation-title:has-text("Order History")');
    await page.waitForTimeout(4000);
    console.log("On page URL:", page.url());
    
    // Log all input element placeholders, classes, names, and custom test attributes!
    const inputs = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('input')).map(i => ({
        type: i.type,
        placeholder: i.placeholder,
        id: i.id,
        name: i.name,
        className: i.className,
        ariaLabel: i.getAttribute('aria-label'),
        dataTestId: i.getAttribute('data-testid'),
        outerHTML: i.outerHTML
      }));
    });
    console.log("--- ORDER HISTORY INPUTS ---");
    console.log(JSON.stringify(inputs, null, 2));

  } catch (error) {
    console.error("Error occurred:", error);
  } finally {
    await browser.close();
  }
})();
