import {test, expect } from '@playwright/test';
test('Open Playwright website', async ({ page }) =>{
    await page.goto('https://playwright.dev/');  //goto is an action not assertion, assertion is for verification 
    await expect(page).toHaveTitle(/Playwright/); //verifying if page has tittle playwright   
});

//creating a new test case
test('Click Get Started', async({page}) =>{
    await page.goto('https://playwright.dev/'); await expect(page.getByRole('heading', { name: 'Installation' }))
    await page.getByRole('link', {name: 'Get started'}).click();
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible(); //si this is verifying that there is a installation heading on the currect page
});

//creating a new test
test('using getByText', async ({page}) =>{
    await page.goto('https://playwright.dev/');
    await page.getByText('Get started').click();
})

//new test
test('Practive fill', async ({page}) =>{
    await page.goto('https://demoqa.com/text-box');
    await page.locator('#userName').fill('Taqwa Abdul Saboor Khan');
    
})

//new test
test('practice check', async({page}) =>{
    await page.goto('https://demoqa.com/checkbox');
    await page.getByRole('checkbox').check();
    await page.waitForTimeout(3000);

    await page.getByRole('checkbox').uncheck();
    await page.waitForTimeout(3000)
})

//creating new test
test('practice selectOption', async ({page}) =>{
    await page.goto('https://demoqa.com/select-menu');
    await page.locator('#oldSelectMenu').selectOption('Purple');
})