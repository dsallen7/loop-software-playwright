import { test, expect, Page } from '@playwright/test';
import testData from '../test-data.json'

test.beforeEach(async ({ page }) => {
    
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle('Vite + React + TS');


    // Click the get started link.
    await page.locator("#username").fill(testData.credentials.username);
    await page.locator("#password").fill(testData.credentials.password);

    await page.locator("[type=submit]").click();

    await expect(page.getByText("Projects")).toBeVisible();
});

test.afterEach(async ({ page }) => {
  await page.getByRole('button', {name: /logout/i }).click();
});

async function navigateToSection(page:Page, label:string) {
  await page.locator("h2").filter({hasText: label}).click();
}

async function verifyColumnItem(page:Page, columnLabel:string, itemLabel:string) {
  //page.locator("//h2[contains(text(),'To Do')]/parent::div//h3[contains(text(), 'Implement user authentication')]")
  await expect(page.locator("//h2[contains(text(),'"+columnLabel+"')]/parent::div//h3[contains(text(), '"+itemLabel+"')]")).toBeVisible();
}

async function verifyItemTag(page:Page, columnLabel:string, itemLabel:string, tagLabel:string) {
  //page.locator("//h2[contains(text(),'To Do')]/parent::div//h3[contains(text(), 'Implement user authentication')]//parent::div//span[contains(text(), 'Feature')]")
  await expect(page.locator("//h2[contains(text(),'"+columnLabel+"')]/parent::div//h3[contains(text(), '"+itemLabel+"')]//parent::div//span[contains(text(), '"+tagLabel+"')]")).toBeVisible();
}

test('Test Case 1', async ({ page }) => {

  // Navigate to "Web Applications"
  await navigateToSection(page, testData.test1.section);
  
  await verifyColumnItem(page, testData.test1.column, testData.test1.item);

  await verifyItemTag(page, testData.test1.column, testData.test1.item, testData.test1.tag1);
  await verifyItemTag(page, testData.test1.column, testData.test1.item, testData.test1.tag2);
});

test('Test Case 2', async ({ page }) => {
  
  await navigateToSection(page, testData.test2.section);
  
  await verifyColumnItem(page, testData.test2.column, testData.test2.item);

  await verifyItemTag(page, testData.test2.column, testData.test2.item, testData.test2.tag1);
});


test('Test Case 3', async ({ page }) => {
  
  await navigateToSection(page, testData.test3.section);
  
  await verifyColumnItem(page, testData.test3.column, testData.test3.item);

  await verifyItemTag(page, testData.test3.column, testData.test3.item, testData.test3.tag1);
});


test('Test Case 4', async ({ page }) => {
  
  await navigateToSection(page, testData.test4.section);
  
  await verifyColumnItem(page, testData.test4.column, testData.test4.item);

  await verifyItemTag(page, testData.test4.column, testData.test4.item, testData.test4.tag1);
});


test('Test Case 5', async ({ page }) => {
  
  await navigateToSection(page, testData.test5.section);
  
  await verifyColumnItem(page, testData.test5.column, testData.test5.item);

  await verifyItemTag(page, testData.test5.column, testData.test5.item, testData.test5.tag1);
  await verifyItemTag(page, testData.test5.column, testData.test5.item, testData.test5.tag2);
});



test('Test Case 6', async ({ page }) => {
  
  await navigateToSection(page, testData.test6.section);
  
  await verifyColumnItem(page, testData.test6.column, testData.test6.item);

  await verifyItemTag(page, testData.test6.column, testData.test6.item, testData.test6.tag1);
});