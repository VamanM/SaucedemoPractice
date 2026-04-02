const cartAssertions = require('../../../assertions/cart.assertions');
const checkoutAssertions = require('../../../assertions/checkout.assertions');
const checkoutData = require('../../../data/checkout.data');
const cartPage = require('../../../pages/cart.page');
const checkoutOverviewPage = require('../../../pages/checkout-overview.page');
const checkoutStepOnePage = require('../../../pages/checkout-step-one.page');
const header = require('../../../components/header.component');
const inventoryPage = require('../../../pages/inventory.page');
const orderPlacementFlow = require('../../../flows/order-placement.flow');

describe('Order placement regression - checkout validation', () => {
  checkoutData.requiredFieldCases.forEach((scenario) => {
    it(`[${scenario.id}] blocks checkout when ${scenario.label} is missing`, () => {
      orderPlacementFlow.reachCheckoutStepOneFromInventory(['backpack']);

      checkoutAssertions.assertCustomerInformationFormVisible();
      checkoutStepOnePage.fillCustomerInformation(scenario.formData);
      checkoutStepOnePage.continue();

      checkoutAssertions.assertValidationMessage(scenario.message);
      checkoutStepOnePage.assertLoaded();
    });
  });

  it('[OPR-015] returns to cart when checkout step one is canceled', () => {
    orderPlacementFlow.reachCheckoutStepOneFromInventory(['backpack']);

    checkoutStepOnePage.cancel();

    cartPage.assertLoaded();
    cartAssertions.assertCartContainsProducts(['backpack']);
  });

  it('[OPR-021] returns to inventory from overview without losing the in-progress cart', () => {
    orderPlacementFlow.reachCheckoutOverviewFromInventory(['backpack']);

    checkoutOverviewPage.cancel();

    inventoryPage.assertLoaded();
    header.assertBadgeCount(1);
  });
});
