const checkoutAssertions = require('../../../assertions/checkout.assertions');
const orderAssertions = require('../../../assertions/order.assertions');
const orderPlacementFlow = require('../../../flows/order-placement.flow');

describe('Order placement regression - happy path', () => {
  it('[OPR-001] places an order with one item added from inventory', () => {
    orderPlacementFlow.reachCheckoutOverviewFromInventory(['backpack']);

    checkoutAssertions.assertOverviewContainsProducts(['backpack']);

    orderPlacementFlow.finishOrder();
    orderAssertions.assertOrderCompleted();
  });

  it('[OPR-002] places an order with one item added from product details', () => {
    orderPlacementFlow.reachCheckoutOverviewFromProductDetails('bikeLight');

    checkoutAssertions.assertOverviewContainsProducts(['bikeLight']);

    orderPlacementFlow.finishOrder();
    orderAssertions.assertOrderCompleted();
  });

  it('[OPR-003] places a multi-item order and preserves pricing integrity in overview', () => {
    const selectedProducts = ['backpack', 'bikeLight', 'boltShirt'];

    orderPlacementFlow.reachCheckoutOverviewFromInventory(selectedProducts);

    checkoutAssertions.assertOverviewContainsProducts(selectedProducts);
    checkoutAssertions.assertPricingSummaryForProducts(selectedProducts);

    orderPlacementFlow.finishOrder();
    orderAssertions.assertOrderCompleted();
  });
});
