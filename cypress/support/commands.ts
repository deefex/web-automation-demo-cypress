import { credentials } from '../../src/testdata/credentials';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      loginAsDefaultUser(): Chainable<void>;
    }
  }
}

Cypress.Commands.add('loginAsDefaultUser', () => {
  cy.visit('/login');
  cy.get('#username').clear().type(credentials.valid.username);
  cy.get('#password').clear().type(credentials.valid.password, { log: false });
  cy.get('button[type="submit"]').click();
});

export {};
