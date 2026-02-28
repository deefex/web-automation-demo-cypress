import { DynamicControlsPage } from '../../src/pages/dynamic-controls.page';

describe('Dynamic Controls', () => {
  const page = new DynamicControlsPage();

  it('removes and adds checkbox with status messages', () => {
    page.visit();
    page.removeCheckbox();
    page.getMessage().should('have.text', "It's gone!");
    cy.get('#checkbox').should('not.exist');

    page.removeCheckbox();
    page.getMessage().should('have.text', "It's back!");
    cy.get('#checkbox').should('exist');
  });

  it('enables and disables input with status messages', () => {
    page.visit();
    cy.get('#input-example input').should('be.disabled');

    page.toggleInput();
    page.getMessage().should('have.text', 'It\'s enabled!');
    cy.get('#input-example input').should('be.enabled').type('Automation works');

    page.toggleInput();
    page.getMessage().should('have.text', 'It\'s disabled!');
    cy.get('#input-example input').should('be.disabled');
  });
});
