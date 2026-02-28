import { BasePage } from './base.page';

export class DynamicContentPage extends BasePage {
  constructor() {
    super('/dynamic_content');
  }

  getContentRows(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('#content > .row');
  }
}
