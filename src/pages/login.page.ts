import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  constructor() {
    super('/login');
  }

  login(username: string, password: string): void {
    cy.get('#username').clear().type(username);
    cy.get('#password').clear().type(password, { log: false });
    cy.get('button[type="submit"]').click();
  }

  getFlashMessage(): Cypress.Chainable<string> {
    return cy.get('#flash').invoke('text').then((text) => text.trim());
  }
}
