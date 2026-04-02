Cypress.Commands.add('getByTestId', (value, ...args) => {
  return cy.get(`[data-test="${value}"]`, ...args);
});

Cypress.Commands.add('captureOrderStep', (stepName) => {
  cy.screenshot(`order-placement/${stepName}`, {
    capture: 'viewport',
  });
});
