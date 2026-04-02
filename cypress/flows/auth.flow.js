const loginPage = require('../pages/login.page');
const inventoryPage = require('../pages/inventory.page');
const users = require('../data/users.data');

class AuthFlow {
  loginAs(userKey = 'standard') {
    loginPage.visit();
    loginPage.submitCredentials(users[userKey]);
    inventoryPage.assertLoaded();
  }

  attemptLogin(userKey) {
    loginPage.visit();
    loginPage.submitCredentials(users[userKey]);
  }
}

module.exports = new AuthFlow();
