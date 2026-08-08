import { expect } from '@playwright/test';

export class StandingOrdersPage {
    constructor(page) {
        this.page = page;

        // Standing Orders list page
        this.createStandingOrderButton = page.locator('button:has-text("Create Standing Order")');
        this.standingOrderNameInput = page.locator('input[placeholder*="Standing Order Name"]');
        this.last60DaysRadio = page.locator('label:has-text("Last 60 days")');
        this.firstRowQtyInput = page.locator('table tbody tr').first().locator('input[type="number"]');
        this.addToStandingOrderButton = page.locator('button:has-text("ADD TO STANDING ORDER")');

        // Submit Request flow
        this.submitCreateRequestButton = page.locator('button:has-text("SUBMIT CREATE REQUEST")');

        // Request Changes Modal
        this.modalEmailInput = page.locator('div.modal-content input[type="email"]');
        this.modalPhoneInput = page.locator('div.modal-content input[type="tel"]');
        this.modalEffectiveFromInput = page.locator('div.modal-content input[name="effectiveFrom"]');
        this.modalSendButton = page.locator('div.modal-content button:has-text("SEND")');
        
        // Success Message
        this.successAlert = page.locator('text="Your standing order request has been submitted to our customer services team. You will be notified when this request has been completed."');
    }

    async clickCreateStandingOrder() {
        await this.createStandingOrderButton.click();
    }

    async enterStandingOrderName(name) {
        await this.standingOrderNameInput.fill(name);
    }

    async selectHistoryRadio() {
        await this.last60DaysRadio.click();
    }

    async setFirstRowQuantity(qty) {
        await this.firstRowQtyInput.fill(qty.toString());
    }

    async clickAddToStandingOrder() {
        await this.addToStandingOrderButton.click();
    }

    async clickSubmitCreateRequest() {
        await this.submitCreateRequestButton.click();
    }

    async fillRequestModal(email, phone, effectiveDate, days = []) {
        await this.modalEmailInput.fill(email);
        await this.modalPhoneInput.fill(phone);
        await this.modalEffectiveFromInput.fill(effectiveDate);

        // Check the specified days checkboxes
        for (const day of days) {
            const checkbox = this.page.locator(`div.modal-content input[type="checkbox"][name="${day.toLowerCase()}"], div.modal-content label:has-text("${day}") input`);
            if (await checkbox.count() > 0) {
                await checkbox.check();
            } else {
                // Fallback click on label containing day text
                await this.page.click(`div.modal-content label:has-text("${day}")`);
            }
        }
    }

    async clickSendRequest() {
        await this.modalSendButton.click();
    }

    async assertSubmissionSuccess() {
        await expect(this.successAlert).toBeVisible();
    }
}
