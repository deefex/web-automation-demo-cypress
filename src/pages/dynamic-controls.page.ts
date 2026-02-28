import { BasePage } from './base.page';

export class DynamicControlsPage extends BasePage {
  constructor() {
    super('/dynamic_controls');
  }

  removeCheckbox(): void {
    cy.get('#checkbox-example button').click();
  }

  toggleInput(): void {
    cy.get('#input-example button').click();
  }

  getMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('#message');
  }
}
