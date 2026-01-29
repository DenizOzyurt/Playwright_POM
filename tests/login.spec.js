import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/login'

test('test', async ({ page }) => {

    const login = new LoginPage(page)
    await login.connexion('https://the-internet.herokuapp.com/login')
    // await page.pause()
    await login.loginFunction('tomsmith', 'SuperSecretPassword!')

//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('Playwright');
//   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill('Test1234');
//   await page.getByRole('button', { name: ' Login' }).click();
});