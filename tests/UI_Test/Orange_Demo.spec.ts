import { test, expect } from '@playwright/test';

test('verify login functionality using valid credentials', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator("//input[@placeholder ='Username']").fill('Admin');
  await page.locator("//input[@placeholder ='Password']").fill('admin123');
  await page.locator("//button[@type='submit']").click();
  await expect(page.locator('h6')).toContainText('Dashboard');
  //console.log("page.locator('//h6[@class='oxd-text oxd-text--h6 oxd-topbar-header-breadcrumb-module'])");
  
  await page.locator("//p[@class='oxd-userdropdown-name']").click();
  await expect(page.locator("//a[@href='/web/index.php/auth/logout']")).toBeVisible();

  await page.locator("//a[@href='/web/index.php/auth/logout']").click();

  


 
});