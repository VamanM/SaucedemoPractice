const cartPage = require('../pages/cart.page');
const header = require('../components/header.component');
const products = require('../data/products.data');

class CartAssertions {
  assertBadgeCount(expectedCount) {
    header.assertBadgeCount(expectedCount);
  }

  assertNoBadge() {
    header.assertNoBadge();
  }

  assertCartContainsProducts(productKeys) {
    cartPage.cartItems().should('have.length', productKeys.length);

    productKeys.forEach((productKey) => {
      cartPage
        .cartItem(productKey)
        .should('contain.text', products[productKey].name)
        .and('contain.text', `$${products[productKey].price.toFixed(2)}`);
    });
  }

  assertCartIsEmpty() {
    cartPage.findCartItems().should('have.length', 0);
    this.assertNoBadge();
  }
}

module.exports = new CartAssertions();
