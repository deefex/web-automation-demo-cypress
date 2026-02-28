import { BasePage } from './base.page';

export class ChallengingDomPage extends BasePage {
  constructor() {
    super('/challenging_dom');
  }

  getTopButtons(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('.example .button');
  }

  getTableHeaders(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('table thead th');
  }

  getTableRows(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('table tbody tr');
  }
}
