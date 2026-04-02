const cartPage = require('../pages/cart.page');
const checkoutCompletePage = require('../pages/checkout-complete.page');
const checkoutOverviewPage = require('../pages/checkout-overview.page');
const checkoutStepOnePage = require('../pages/checkout-step-one.page');
const header = require('../components/header.component');
const inventoryPage = require('../pages/inventory.page');
const loginPage = require('../pages/login.page');
const productDetailsPage = require('../pages/product-details.page');

class OrderAssertions {
  assertInventoryReadyForOrdering(productKey) {
    inventoryPage.assertLoaded();
    inventoryPage.productCard(productKey).should('be.visible');
    inventoryPage.addToCartButton(productKey).should('be.visible');
    header.cartLink().should('be.visible');
  }

  assertProductDetailsReadyForOrdering(productKey) {
    productDetailsPage.assertLoaded(productKey);
    productDetailsPage.itemImage().should('be.visible');
    productDetailsPage.itemPrice().should('be.visible');
    productDetailsPage.addToCartButton(productKey).should('be.visible');
  }

  assertCartStepReady() {
    cartPage.assertLoaded();
    cartPage.checkoutButton().should('be.visible');
    cartPage.continueShoppingButton().should('be.visible');
  }

  assertCheckoutStepOneReady() {
    checkoutStepOnePage.assertLoaded();
    checkoutStepOnePage.firstNameField().should('be.visible');
    checkoutStepOnePage.lastNameField().should('be.visible');
    checkoutStepOnePage.postalCodeField().should('be.visible');
  }

  assertCheckoutOverviewReady() {
    checkoutOverviewPage.assertLoaded();
    checkoutOverviewPage.itemTotalLabel().should('be.visible');
    checkoutOverviewPage.taxLabel().should('be.visible');
    checkoutOverviewPage.totalLabel().should('be.visible');
    checkoutOverviewPage.finishButton().should('be.visible');
  }

  assertOrderCompleted() {
    checkoutCompletePage.assertLoaded();
    checkoutCompletePage.confirmationHeader().should('have.text', 'Thank you for your order!');
    header.assertNoBadge();
  }

  assertLoggedOut() {
    loginPage.assertLoaded();
    loginPage.usernameField().should('be.visible');
  }
}

module.exports = new OrderAssertions();
