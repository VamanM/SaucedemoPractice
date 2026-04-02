const cartPage = require('../pages/cart.page');
const header = require('../components/header.component');
const inventoryPage = require('../pages/inventory.page');
const productDetailsPage = require('../pages/product-details.page');

class CartFlow {
  addProductsFromInventory(productKeys) {
    productKeys.forEach((productKey) => {
      inventoryPage.addProduct(productKey);
    });
  }

  addProductFromDetails(productKey) {
    inventoryPage.openProductDetails(productKey);
    productDetailsPage.assertLoaded(productKey);
    productDetailsPage.addProduct(productKey);
  }

  openCart() {
    header.openCart();
    cartPage.assertLoaded();
  }
}

module.exports = new CartFlow();
