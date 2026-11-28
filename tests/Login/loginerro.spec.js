import { test } from '@playwright/test';
import { LoginPage } from '../../page/Login/LoginPage.js';

test.describe('WEB | Login com erro', () => {
  test('exibe erro ao tentar acessar com credenciais invalidas', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login('email.invalido@example.com', 'SenhaInvalida123!');
  });
});
