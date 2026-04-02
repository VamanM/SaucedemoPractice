const products = require('../data/products.data');

class CartPage {
  cartItems() {
    return cy.get('.cart_item');
  }

  findCartItems() {
    return cy.get('body').find('.cart_item');
  }

  cartItem(productKey) {
    return cy.contains('.cart_item', products[productKey].name);
  }

  continueShoppingButton() {
    return cy.getByTestId('continue-shopping');
  }

  checkoutButton() {
    return cy.getByTestId('checkout');
  }

  removeButton(productKey) {
    return cy.get(`#remove-${products[productKey].slug}`);
  }

  removeProduct(productKey) {
    this.removeButton(productKey).click();
  }

  continueShopping() {
    this.continueShoppingButton().click();
  }

  checkout() {
    this.checkoutButton().click();
  }

  assertLoaded() {
    cy.location('pathname').should('eq', '/cart.html');
    cy.get('.cart_list').should('be.visible');
  }
}

module.exports = new CartPage();
