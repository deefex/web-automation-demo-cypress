import { BasePage } from './base.page';

export class AbTestPage extends BasePage {
  constructor() {
    super('/abtest');
  }

  getTitle(): Cypress.Chainable<string> {
    return this.getHeading().invoke('text').then((text) => text.trim());
  }
}
