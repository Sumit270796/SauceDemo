const { test, expect } = require('@playwright/test');

test('standard user can log in and see the Products page', async ({ page }) => {
	await page.goto('https://www.saucedemo.com/');

	await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
	await expect(page.getByLabel('Password')).toBeVisible();
	await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

	await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
	await page.getByLabel('Password').fill('secret_sauce');
	await page.getByRole('button', { name: 'Login' }).click();

	await expect(page).toHaveURL(/inventory\.html/);
	await expect(page.getByText('Products', { exact: true })).toBeVisible();
	await page.screenshot({ path: 'screenshots/verifylogin-products.png', fullPage: true });
});