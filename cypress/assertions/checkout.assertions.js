const checkoutOverviewPage = require('../pages/checkout-overview.page');
const checkoutStepOnePage = require('../pages/checkout-step-one.page');
const products = require('../data/products.data');

function parseCurrency(label) {
  return Number(label.replace(/[^0-9.]/g, ''));
}

class CheckoutAssertions {
  assertCustomerInformationFormVisible() {
    checkoutStepOnePage.assertLoaded();
    checkoutStepOnePage.firstNameField().should('be.visible');
    checkoutStepOnePage.lastNameField().should('be.visible');
    checkoutStepOnePage.postalCodeField().should('be.visible');
    checkoutStepOnePage.continueButton().should('be.visible');
    checkoutStepOnePage.cancelButton().should('be.visible');
  }

  assertValidationMessage(expectedMessage) {
    checkoutStepOnePage.errorMessage().should('have.text', expectedMessage);
  }

  assertOverviewContainsProducts(productKeys) {
    checkoutOverviewPage.assertLoaded();
    checkoutOverviewPage.overviewItems().should('have.length', productKeys.length);

    productKeys.forEach((productKey) => {
      checkoutOverviewPage
        .overviewItem(productKey)
        .should('contain.text', products[productKey].name)
        .and('contain.text', `$${products[productKey].price.toFixed(2)}`);
    });
  }

  assertPricingSummaryForProducts(productKeys) {
    const expectedSubtotal = productKeys.reduce((sum, productKey) => {
      return sum + products[productKey].price;
    }, 0);

    checkoutOverviewPage.itemTotalLabel().invoke('text').then((subtotalText) => {
      expect(parseCurrency(subtotalText)).to.equal(expectedSubtotal);
    });

    checkoutOverviewPage.taxLabel().invoke('text').then((taxText) => {
      const tax = parseCurrency(taxText);

      checkoutOverviewPage.totalLabel().invoke('text').then((totalText) => {
        expect(parseCurrency(totalText)).to.equal(Number((expectedSubtotal + tax).toFixed(2)));
      });
    });
  }
}

module.exports = new CheckoutAssertions();
