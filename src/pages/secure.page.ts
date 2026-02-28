export class SecurePage {
  assertLoggedIn(): void {
    cy.url().should('include', '/secure');
    cy.get('#flash').should('contain.text', 'You logged into a secure area!');
  }

  logout(): void {
    cy.get('a.button.secondary.radius').contains('Logout').click();
  }
}
