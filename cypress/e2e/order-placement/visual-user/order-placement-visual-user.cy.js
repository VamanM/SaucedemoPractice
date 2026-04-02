const cartAssertions = require('../../../assertions/cart.assertions');
const checkoutAssertions = require('../../../assertions/checkout.assertions');
const orderAssertions = require('../../../assertions/order.assertions');
const authFlow = require('../../../flows/auth.flow');
const checkoutFlow = require('../../../flows/checkout.flow');
const cartPage = require('../../../pages/cart.page');
const header = require('../../../components/header.component');
const inventoryPage = require('../../../pages/inventory.page');
const productDetailsPage = require('../../../pages/product-details.page');

describe('Order placement regression - visual user', () => {
  it('[OPR-031] keeps critical order controls visible for visual_user across the order flow', () => {
    authFlow.loginAs('visual');

    orderAssertions.assertInventoryReadyForOrdering('backpack');
    cy.captureOrderStep('visual-user-inventory');

    inventoryPage.openProductDetails('backpack');
    orderAssertions.assertProductDetailsReadyForOrdering('backpack');
    cy.captureOrderStep('visual-user-product-details');

    productDetailsPage.addProduct('backpack');
    cartAssertions.assertBadgeCount(1);

    header.openCart();
    orderAssertions.assertCartStepReady();
    cartAssertions.assertCartContainsProducts(['backpack']);
    cy.captureOrderStep('visual-user-cart');

    cartPage.checkout();
    orderAssertions.assertCheckoutStepOneReady();
    cy.captureOrderStep('visual-user-checkout-step-one');

    checkoutFlow.reachOverview();
    orderAssertions.assertCheckoutOverviewReady();
    checkoutAssertions.assertOverviewContainsProducts(['backpack']);
    cy.captureOrderStep('visual-user-checkout-overview');

    checkoutFlow.finishOrder();
    orderAssertions.assertOrderCompleted();
    cy.captureOrderStep('visual-user-checkout-complete');
  });
});
