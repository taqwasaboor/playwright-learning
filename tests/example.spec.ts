// test and expect are being imported
//test: use to create a test
//expect: use to check if something is correct
import { test, expect } from '@playwright/test'; 

//"test" creates one test case, and we are giving that case a tittle
// async gives permission to use await function which essentially means waiting for a task to be finished
//page represents the browser tab youre controlling
test('has title', async ({ page }) => {
  //await is used so it waits until the page is loaded to go to the next line
  //page refers to the browser tab you want to control
  //.goto mean open that url
  await page.goto('https://playwright.dev/');

  // expect(page) mean that i want to verify something about this page
  //.toHaveTitle is an assertion that basically chekcs the browser tittle like google or playwright
  //(/playwright/) here means that page tittle should contain the term playwright in it
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  //locator tells playwright which component on this page do you want to interact with 
  //action performs a specific operation
  //getByRole is a locator
  //('link', { name: 'Get started' } basically means find the link that says get started
  //.click is an action
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  //.toBeVisible() is a Playwright assertion used to check that an element is visible on the page.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
