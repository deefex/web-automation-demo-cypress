import { BasePage } from './base.page';

export class DropdownPage extends BasePage {
  constructor() {
    super('/dropdown');
  }

  getDropdown(): Cypress.Chainable<JQuery<HTMLSelectElement>> {
    return cy.get('#dropdown');
  }
}
