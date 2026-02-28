import { DynamicContentPage } from '../../src/pages/dynamic-content.page';

describe('Dynamic Content', () => {
  const page = new DynamicContentPage();

  it('renders expected static content containers', () => {
    page.visit();
    page.getContentRows().should('have.length.at.least', 3);
    page.getContentRows().each(($row) => {
      cy.wrap($row).find('img').should('have.length', 1);
      cy.wrap($row).find('.large-10').invoke('text').should('match', /\S+/);
    });
  });
});
