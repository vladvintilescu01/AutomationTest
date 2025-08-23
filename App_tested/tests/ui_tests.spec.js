const {test, expect} = require('@playwright/test');

test.describe('Login Test', () => {
  test('Valid', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByRole('button', { name: 'Add' })).toBeVisible();
  });
  test('Invalid', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Login failed'); 
        await dialog.accept();
  });
  });
});

test.describe('Add Item Test', () => {
  test('Item is added', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.fill('input[placeholder="Item name"]', 'Item Test 1');
    await page.getByRole('button', { name: 'Add' }).click();
    const items = await page.locator('li').allTextContents();
    console.log(items); 
    expect(items.some(item => item.includes('Item Test 1'))).toBe(true);
  });
    test('Item is not added', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.fill('input[placeholder="Item name"]', 'Item Test 2');
    const items = await page.locator('li').allTextContents();
    console.log(items); 
    expect(items.some(item => item.includes('Item Test 2'))).toBe(false);
  });
});

test.describe('Edit Item Test', () => {
  test('Item is edited', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.fill('input[placeholder="Item name"]', 'Item Test 6');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.locator('li:has-text("Item Test 6") >> text=Edit').click();
    const input = page.locator('input[value="Item Test 6"]');
    await expect(input).toBeVisible();
    await input.fill('Item Test 6 New');
    await page.getByRole('button', { name: 'Save' }).click();
    //await page.screenshot({ path: 'edit-mode.png', fullPage: true });
    const items = await page.locator('li').allTextContents();
    console.log(items);
    expect(items.some(item => item.includes('Item Test 6 New'))).toBe(true);
  });
  test('Item is not edited', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.fill('input[placeholder="Item name"]', 'Item Test 7');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.locator('li:has-text("Item Test 7") >> text=Edit').click();
    const input = page.locator('input[value="Item Test 7"]');
    await expect(input).toBeVisible();
    await input.fill('Item Test 7 New');
    //await page.screenshot({ path: 'edit-mode.png', fullPage: true });
    const items = await page.locator('li').allTextContents();
    console.log(items);
    expect(items.some(item => item.includes('Item Test 7 New'))).toBe(false);
  });
});

test.describe('Delete Item Test', () => {
  test('Item is deleted', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.fill('input[placeholder="Item name"]', 'Item Test 8');
    await page.getByRole('button', { name: 'Add' }).click();
    await page.locator('li:has-text("Item Test 8") >> text=Delete').click();
    //await page.screenshot({ path: 'edit-mode.png', fullPage: true });
    const items = await page.locator('li').allTextContents();
    expect(items.some(item => item.includes('Item Test 8'))).toBe(false);
  });
  test('Item is not deleted', async ({ page }) => {
    await page.goto('http://localhost:5173');
    await page.fill('input[placeholder="email"]', 'test@example.com');
    await page.fill('input[placeholder="password"]', '123456');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.fill('input[placeholder="Item name"]', 'Item Test 9');
    await page.getByRole('button', { name: 'Add' }).click();
    //await page.screenshot({ path: 'edit-mode.png', fullPage: true });
    const items = await page.locator('li').allTextContents();
    console.log(items);
    expect(items.some(item => item.includes('Item Test 9'))).toBe(true);
  });
});

