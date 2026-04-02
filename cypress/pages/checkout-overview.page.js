const products = require('../data/products.data');

class CheckoutOverviewPage {
  overviewItems() {
    return cy.get('.cart_item');
  }

  overviewItem(productKey) {
    return cy.contains('.cart_item', products[productKey].name);
  }

  itemTotalLabel() {
    return cy.get('.summary_subtotal_label');
  }

  taxLabel() {
    return cy.get('.summary_tax_label');
  }

  totalLabel() {
    return cy.get('.summary_total_label');
  }

  finishButton() {
    return cy.getByTestId('finish');
  }

  cancelButton() {
    return cy.getByTestId('cancel');
  }

  finish() {
    this.finishButton().click();
  }

  cancel() {
    this.cancelButton().click();
  }

  assertLoaded() {
    cy.location('pathname').should('eq', '/checkout-step-two.html');
    cy.get('.summary_info').should('be.visible');
  }
}

module.exports = new CheckoutOverviewPage();
