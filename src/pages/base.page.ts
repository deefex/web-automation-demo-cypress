export abstract class BasePage {
  protected readonly path: string;

  protected constructor(path: string) {
    this.path = path;
  }

  visit(): void {
    cy.visit(this.path);
  }

  getHeading(): Cypress.Chainable<JQuery<HTMLHeadingElement>> {
    return cy.get('h3');
  }
}
