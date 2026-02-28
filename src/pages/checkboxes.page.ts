import { BasePage } from './base.page';

export class CheckboxesPage extends BasePage {
  constructor() {
    super('/checkboxes');
  }

  checkbox(index: number): Cypress.Chainable<JQuery<HTMLInputElement>> {
    return cy.get('.example input[type="checkbox"]').eq(index);
  }
}
