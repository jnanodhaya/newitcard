import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  test.setTimeout(60000)  
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',{
waitUntil:
'domcontentloaded',
timeout: 60000
  });
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard',exact:true })).toBeVisible();
});