import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://projeto-entra21.web.app/auth/login');
  await page.goto('https://projeto-entra21.web.app/auth/login');
await page.getByText('Acessar E-RotasEntre com seu e-mail e senhaEmailEmailSenhaSenhaLembrar-').click();
await page.getByTestId('email').click();
await page.getByTestId('email').fill('qa.usuario@example.com');
await page.getByTestId('password').click();
await page.getByTestId('password').fill('jYAkunratPqHCZQY!');
await page.getByTestId('password').press('ControlOrMeta+b');
await page.getByTestId('login-submit').click();
await page.getByRole('link', { name: 'QU QA Usuário Usuário' }).click();

await page.getByTestId('oldPassword').click();
});