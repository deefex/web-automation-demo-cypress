import {
  DynamicLoadingExampleOnePage,
  DynamicLoadingExampleTwoPage
} from '../../src/pages/dynamic-loading.page';

describe('Dynamic Loading', () => {
  it('waits for hidden element in Example 1', () => {
    const page = new DynamicLoadingExampleOnePage();
    page.visit();
    page.start();

    cy.get('#finish h4').should('be.visible').and('have.text', 'Hello World!');
  });

  it('waits for element to appear in Example 2', () => {
    const page = new DynamicLoadingExampleTwoPage();
    page.visit();
    page.start();

    cy.get('#finish h4').should('be.visible').and('have.text', 'Hello World!');
  });
});
