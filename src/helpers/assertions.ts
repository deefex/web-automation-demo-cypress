export const expectCheckboxState = (
  checkbox: Cypress.Chainable<JQuery<HTMLInputElement>>,
  checked: boolean
): void => {
  if (checked) {
    checkbox.should('be.checked');
    return;
  }

  checkbox.should('not.be.checked');
};

export const expectColumnHeaders = (
  headers: Cypress.Chainable<JQuery<HTMLElement>>,
  expected: string[]
): void => {
  headers.should('have.length', expected.length);
  headers.each(($header, index) => {
    expect($header.text().trim()).to.eq(expected[index]);
  });
};
