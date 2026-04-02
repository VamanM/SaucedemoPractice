class CheckoutStepOnePage {
  firstNameField() {
    return cy.getByTestId('firstName');
  }

  lastNameField() {
    return cy.getByTestId('lastName');
  }

  postalCodeField() {
    return cy.getByTestId('postalCode');
  }

  continueButton() {
    return cy.getByTestId('continue');
  }

  cancelButton() {
    return cy.getByTestId('cancel');
  }

  errorMessage() {
    return cy.getByTestId('error');
  }

  fillCustomerInformation({ firstName, lastName, postalCode }) {
    if (firstName !== undefined) {
      this.firstNameField().clear().type(firstName);
    }

    if (lastName !== undefined) {
      this.lastNameField().clear().type(lastName);
    }

    if (postalCode !== undefined) {
      this.postalCodeField().clear().type(postalCode);
    }
  }

  continue() {
    this.continueButton().click();
  }

  cancel() {
    this.cancelButton().click();
  }

  assertLoaded() {
    cy.location('pathname').should('eq', '/checkout-step-one.html');
    cy.get('.checkout_info').should('be.visible');
  }
}

module.exports = new CheckoutStepOnePage();
