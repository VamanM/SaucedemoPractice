class LoginPage {
  visit() {
    cy.visit('/');
  }

  usernameField() {
    return cy.getByTestId('username');
  }

  passwordField() {
    return cy.getByTestId('password');
  }

  loginButton() {
    return cy.getByTestId('login-button');
  }

  errorMessage() {
    return cy.getByTestId('error');
  }

  submitCredentials({ username, password }) {
    this.usernameField().clear().type(username);
    this.passwordField().clear().type(password, { log: false });
    this.loginButton().click();
  }

  assertLoaded() {
    cy.location('pathname').should('eq', '/');
    this.loginButton().should('be.visible');
  }
}

module.exports = new LoginPage();
