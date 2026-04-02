const authFlow = require('../../../flows/auth.flow');
const loginPage = require('../../../pages/login.page');

describe('Order placement regression - negative users', () => {
  it('[OPR-022] prevents locked out user from entering the order placement flow', () => {
    authFlow.attemptLogin('lockedOut');

    loginPage.errorMessage().should('contain.text', 'Sorry, this user has been locked out.');
    loginPage.assertLoaded();
  });

  it('[OPR-025] prevents invalid credentials from entering the order placement flow', () => {
    authFlow.attemptLogin('invalid');

    loginPage
      .errorMessage()
      .should('contain.text', 'Username and password do not match any user in this service');
    loginPage.assertLoaded();
  });
});
