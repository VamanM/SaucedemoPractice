const products = require('../data/products.data');

class ProductDetailsPage {
  itemName() {
    return cy.get('.inventory_details_name');
  }

  itemPrice() {
    return cy.get('.inventory_details_price');
  }

  itemImage() {
    return cy.get('.inventory_details_img');
  }

  addToCartButton() {
    return cy.getByTestId('add-to-cart');
  }

  addProduct() {
    this.addToCartButton().click();
  }

  backToProducts() {
    cy.getByTestId('back-to-products').click();
  }

  assertLoaded(productKey) {
    cy.location('pathname').should('eq', '/inventory-item.html');
    this.itemName().should('have.text', products[productKey].name);
  }
}

module.exports = new ProductDetailsPage();
