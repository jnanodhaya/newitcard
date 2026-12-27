import { test, expect } from '@playwright/test';

test ('verify employ status',async({page}) =>{

// Launch URL

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

await page.locator('input[name="username"]').fill('Admin');
await page.locator('input[name="password"]').fill('admin123');
await page.locator('button[type="submit"]').click();
await expect (page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
await page.getByRole('link', { name: 'Admin' }).click();
//await page.locator("Link,{name:'Admin'}").click();
await page.getByRole('menuitem', { name: 'Job Titles' }).click();



})