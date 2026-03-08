import { test, expect } from '@playwright/test';
import {LoginPage} from "../../pages/login";

test('test', async ({ page }) => {

  const loginPage = new LoginPage(page)

  await loginPage.gotoLoginPage()
  await loginPage.login('tomsmith', 'SuperSecretPassword!')
  
  //await page.goto('https://the-internet.herokuapp.com/login');
  //await loginPage.username_textbox.fill('tomsmith');
  //await loginPage.password_textbox.fill('SuperSecretPassword!');
  //await loginPage.login_button.click();
});