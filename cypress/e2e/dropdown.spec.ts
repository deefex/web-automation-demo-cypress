import { DropdownPage } from '../../src/pages/dropdown.page';

describe('Dropdown', () => {
  const page = new DropdownPage();

  it('selects options by value and index', () => {
    page.visit();

    page.getDropdown().find(':selected').should('have.text', 'Please select an option');
    page.getDropdown().select('1').should('have.value', '1');
    page.getDropdown().select(2).should('have.value', '2');
  });
});
