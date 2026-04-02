const cartAssertions = require('../../../assertions/cart.assertions');
const orderAssertions = require('../../../assertions/order.assertions');
const authFlow = require('../../../flows/auth.flow');
const orderPlacementFlow = require('../../../flows/order-placement.flow');
const cartPage = require('../../../pages/cart.page');
const checkoutStepOnePage = require('../../../pages/checkout-step-one.page');
const header = require('../../../components/header.component');
const inventoryPage = require('../../../pages/inventory.page');
const productDetailsPage = require('../../../pages/product-details.page');
const sidebar = require('../../../components/sidebar.component');

describe('Order placement regression - state management', () => {
  it('[OPR-009] keeps the cart state while the user continues shopping inside the order flow', () => {
    authFlow.loginAs();
    inventoryPage.addProduct('backpack');
    header.assertBadgeCount(1);

    header.openCart();
    cartPage.assertLoaded();
    cartAssertions.assertCartContainsProducts(['backpack']);

    cartPage.continueShopping();
    inventoryPage.assertLoaded();
    inventoryPage.openProductDetails('bikeLight');
    productDetailsPage.assertLoaded('bikeLight');
    productDetailsPage.addProduct('bikeLight');

    header.assertBadgeCount(2);
    header.openCart();
    cartPage.assertLoaded();
    cartAssertions.assertCartContainsProducts(['backpack', 'bikeLight']);
  });

  it('[OPR-026] reset app state clears an in-progress order before checkout completion', () => {
    orderPlacementFlow.reachCheckoutStepOneFromInventory(['backpack']);

    orderAssertions.assertCheckoutStepOneReady();
    sidebar.open();
    sidebar.resetAppState();
    sidebar.goToAllItems();

    inventoryPage.assertLoaded();
    cartAssertions.assertNoBadge();

    header.openCart();
    cartPage.assertLoaded();
    cartAssertions.assertCartIsEmpty();
  });

  it('[OPR-024] logout during checkout ends the active order flow', () => {
    orderPlacementFlow.reachCheckoutStepOneFromInventory(['backpack']);

    orderAssertions.assertCheckoutStepOneReady();
    sidebar.open();
    sidebar.logout();

    orderAssertions.assertLoggedOut();
  });
});
