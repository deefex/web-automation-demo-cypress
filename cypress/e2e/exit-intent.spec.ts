import { ExitIntentPage } from '../../src/pages/exit-intent.page';

describe('Exit Intent', () => {
  const page = new ExitIntentPage();

  it('opens and closes the modal', () => {
    page.visit();
    page.triggerModal();

    cy.get('.modal').should('be.visible');
    cy.get('.modal-title').invoke('text').then((text) => {
      expect(text.trim().toLowerCase()).to.eq('this is a modal window');
    });
    cy.get('.modal-footer p').contains('Close').click();
    cy.get('.modal').should('not.be.visible');
  });
});
