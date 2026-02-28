import { BasePage } from './base.page';

export class DynamicLoadingExampleOnePage extends BasePage {
  constructor() {
    super('/dynamic_loading/1');
  }

  start(): void {
    cy.get('#start button').click();
  }
}

export class DynamicLoadingExampleTwoPage extends BasePage {
  constructor() {
    super('/dynamic_loading/2');
  }

  start(): void {
    cy.get('#start button').click();
  }
}
