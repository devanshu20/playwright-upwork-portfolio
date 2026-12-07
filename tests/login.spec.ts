import { expect, test } from '@playwright/test';
import { LoginPage } from './pages/login.page';

test.describe('Login — the-internet.herokuapp.com', () => {
  test('user can log in and log out', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('tomsmith', 'SuperSecretPassword!');
    await login.expectLoggedIn();
    await expect(login.logoutLink).toBeVisible();
    await login.logout();
    await expect(page).toHaveURL(/.*login/);
  });

  test('wrong password shows an error and stays on the login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('tomsmith', 'wrong-password');
    await login.expectLoginError('Your password is invalid!');
  });

  test('wrong username shows an error and stays on the login page', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('not-a-user', 'SuperSecretPassword!');
    await login.expectLoginError('Your username is invalid!');
  });
});
