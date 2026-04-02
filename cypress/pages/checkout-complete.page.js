class CheckoutCompletePage {
  confirmationHeader() {
    return cy.get('.complete-header');
  }

  backHomeButton() {
    return cy.getByTestId('back-to-products');
  }

  assertLoaded() {
    cy.location('pathname').should('eq', '/checkout-complete.html');
    this.confirmationHeader().should('be.visible');
  }
}

module.exports = new CheckoutCompletePage();
