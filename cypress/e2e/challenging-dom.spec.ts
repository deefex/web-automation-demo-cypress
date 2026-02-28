import { expectColumnHeaders } from '../../src/helpers/assertions';
import { ChallengingDomPage } from '../../src/pages/challenging-dom.page';

describe('Challenging DOM', () => {
  const page = new ChallengingDomPage();

  it('validates buttons and table structure', () => {
    page.visit();
    page.getTopButtons().should('have.length', 3);
    page.getTableRows().should('have.length.greaterThan', 0);
    expectColumnHeaders(page.getTableHeaders(), [
      'Lorem',
      'Ipsum',
      'Dolor',
      'Sit',
      'Amet',
      'Diceret',
      'Action'
    ]);
  });
});
