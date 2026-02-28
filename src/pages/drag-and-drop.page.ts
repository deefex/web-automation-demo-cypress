import { BasePage } from './base.page';

export class DragAndDropPage extends BasePage {
  constructor() {
    super('/drag_and_drop');
  }

  dragAtoB(): void {
    cy.window().then((win) => {
      const dataTransfer = new win.DataTransfer();

      cy.get('#column-a')
        .trigger('dragstart', { dataTransfer })
        .trigger('drag', { dataTransfer });

      cy.get('#column-b')
        .trigger('dragover', { dataTransfer })
        .trigger('drop', { dataTransfer });

      cy.get('#column-a').trigger('dragend', { dataTransfer });
    });
  }

  getColumnHeaders(): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get('#columns .column header');
  }
}
