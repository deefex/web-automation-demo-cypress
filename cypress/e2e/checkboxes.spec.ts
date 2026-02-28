import { expectCheckboxState } from '../../src/helpers/assertions';
import { CheckboxesPage } from '../../src/pages/checkboxes.page';

describe('Checkboxes', () => {
  const page = new CheckboxesPage();

  it('checks default states and toggles values', () => {
    page.visit();

    expectCheckboxState(page.checkbox(0), false);
    expectCheckboxState(page.checkbox(1), true);

    page.checkbox(0).check();
    page.checkbox(1).uncheck();

    expectCheckboxState(page.checkbox(0), true);
    expectCheckboxState(page.checkbox(1), false);
  });
});
