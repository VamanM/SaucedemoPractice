const products = require('../data/products.data');

class InventoryPage {
  productList() {
    return cy.get('.inventory_list');
  }

  productCard(productKey) {
    return cy.contains('.inventory_item', products[productKey].name);
  }

  productName(productKey) {
    return this.productCard(productKey).find('.inventory_item_name');
  }

  productPrice(productKey) {
    return this.productCard(productKey).find('.inventory_item_price');
  }

  addToCartButton(productKey) {
    return cy.get(`#add-to-cart-${products[productKey].slug}`);
  }

  removeButton(productKey) {
    return cy.get(`#remove-${products[productKey].slug}`);
  }

  addProduct(productKey) {
    this.addToCartButton(productKey).click();
  }

  openProductDetails(productKey) {
    this.productName(productKey).click();
  }

  assertLoaded() {
    cy.location('pathname').should('eq', '/inventory.html');
    this.productList().should('be.visible');
  }
}

module.exports = new InventoryPage();
