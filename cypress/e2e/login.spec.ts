import { LoginPage } from '../../src/pages/login.page';
import { SecurePage } from '../../src/pages/secure.page';
import { credentials } from '../../src/testdata/credentials';

describe('Login', () => {
  const loginPage = new LoginPage();
  const securePage = new SecurePage();

  it('logs in successfully with valid credentials', () => {
    loginPage.visit();
    loginPage.login(credentials.valid.username, credentials.valid.password);
    securePage.assertLoggedIn();
  });

  it('shows an error for invalid credentials', () => {
    loginPage.visit();
    loginPage.login(credentials.invalid.username, credentials.invalid.password);

    loginPage.getFlashMessage().then((message) => {
      expect(message).to.contain('Your username is invalid!');
    });
  });

  it('logs out successfully after login', () => {
    cy.loginAsDefaultUser();
    securePage.logout();
    cy.url().should('include', '/login');
  });
});
