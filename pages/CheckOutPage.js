class CheckOut {
    constructor(page) {
        this.checkoutButton = page.locator('[data-test="checkout"]');
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.postalCodeInput = page.locator('[data-test="postalCode"]');
        this.checkoutContinueButton = page.locator('[data-test="continue"]');
        this.itemSubtotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.completeHeader = page.locator('[data-test="complete-header"]');
        this.backToHome = page.locator('[data-test="back-to-products"]');
    }

    async Checkout() {
        await this.checkoutButton.click();
    }

    async fillCheckoutInfo(firstName, lastName, postalCode) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async checkoutContinue() {
        await this.checkoutContinueButton.click();
    }

    async getCheckOutSubTotal() {
        const text = await this.itemSubtotal.innerText();
        return this.getAmount(text, 'Item total');
    }

    async getTax() {
        const text = await this.tax.innerText();
        return this.getAmount(text, 'Tax');
    }

    async getTotal() {
        const text = await this.total.innerText();
        return this.getAmount(text, 'Total');
    }

    getAmount(text, label) {
        const amountText = text.replace(`${label}: $`, '');
        const amount = Number(amountText);
        if (!Number.isFinite(amount)) {
            throw new Error(`Could not read ${label} amount from "${text}"`);
        }
        return amount;
    }

    async clickFinishButton() {
        await this.finishButton.click();
    }

    async verifyBacktoHome() {
        await this.backToHome.click();
    }
}

export default CheckOut;