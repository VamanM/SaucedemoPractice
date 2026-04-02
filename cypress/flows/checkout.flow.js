const checkoutData = require('../data/checkout.data');
const cartPage = require('../pages/cart.page');
const checkoutStepOnePage = require('../pages/checkout-step-one.page');
const checkoutOverviewPage = require('../pages/checkout-overview.page');
const checkoutCompletePage = require('../pages/checkout-complete.page');

class CheckoutFlow {
  startFromCart() {
    cartPage.checkout();
    checkoutStepOnePage.assertLoaded();
  }

  completeCustomerInformation(customerKey = 'standard') {
    checkoutStepOnePage.fillCustomerInformation(checkoutData.customers[customerKey]);
  }

  continueToOverview() {
    checkoutStepOnePage.continue();
    checkoutOverviewPage.assertLoaded();
  }

  reachOverview(customerKey = 'standard') {
    this.completeCustomerInformation(customerKey);
    this.continueToOverview();
  }

  finishOrder() {
    checkoutOverviewPage.finish();
    checkoutCompletePage.assertLoaded();
  }
}

module.exports = new CheckoutFlow();
