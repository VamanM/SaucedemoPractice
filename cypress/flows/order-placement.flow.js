const authFlow = require('./auth.flow');
const cartFlow = require('./cart.flow');
const checkoutFlow = require('./checkout.flow');

class OrderPlacementFlow {
  reachCheckoutStepOneFromInventory(productKeys, userKey = 'standard') {
    authFlow.loginAs(userKey);
    cartFlow.addProductsFromInventory(productKeys);
    cartFlow.openCart();
    checkoutFlow.startFromCart();
  }

  reachCheckoutOverviewFromInventory(productKeys, options = {}) {
    const { userKey = 'standard', customerKey = 'standard' } = options;

    this.reachCheckoutStepOneFromInventory(productKeys, userKey);
    checkoutFlow.reachOverview(customerKey);
  }

  reachCheckoutOverviewFromProductDetails(productKey, options = {}) {
    const { userKey = 'standard', customerKey = 'standard' } = options;

    authFlow.loginAs(userKey);
    cartFlow.addProductFromDetails(productKey);
    cartFlow.openCart();
    checkoutFlow.startFromCart();
    checkoutFlow.reachOverview(customerKey);
  }

  finishOrder() {
    checkoutFlow.finishOrder();
  }
}

module.exports = new OrderPlacementFlow();
