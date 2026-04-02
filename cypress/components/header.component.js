class HeaderComponent {
  pageTitle() {
    return cy.get('.title');
  }

  cartLink() {
    return cy.get('.shopping_cart_link');
  }

  openCart() {
    this.cartLink().click();
  }

  cartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  findCartBadge() {
    return cy.get('body').find('.shopping_cart_badge');
  }

  assertBadgeCount(expectedCount) {
    this.cartBadge().should('have.text', `${expectedCount}`);
  }

  assertNoBadge() {
    this.findCartBadge().should('have.length', 0);
  }
}

module.exports = new HeaderComponent();
