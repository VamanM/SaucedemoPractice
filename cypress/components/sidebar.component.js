class SidebarComponent {
  menuButton() {
    return cy.get('#react-burger-menu-btn');
  }

  closeButton() {
    return cy.get('#react-burger-cross-btn');
  }

  allItemsLink() {
    return cy.get('#inventory_sidebar_link');
  }

  logoutLink() {
    return cy.get('#logout_sidebar_link');
  }

  resetAppStateLink() {
    return cy.get('#reset_sidebar_link');
  }

  open() {
    this.menuButton().click();
    this.allItemsLink().should('be.visible');
  }

  close() {
    this.closeButton().click();
  }

  goToAllItems() {
    this.allItemsLink().click();
  }

  logout() {
    this.logoutLink().click();
  }

  resetAppState() {
    this.resetAppStateLink().click();
  }
}

module.exports = new SidebarComponent();
