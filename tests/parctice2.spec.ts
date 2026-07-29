import {test, expect}  from '@playwright/test';
test ('Practice fill', async ({page}) =>{
    await page.goto ('https://demoqa.com/text-box');
    await page.locator('#userName').fill('Taqwa Saboor');
    await page.locator('#userEmail').fill('taqwasaboor@example.com');
    await page.locator('#currentAddress').fill('123 street y6, pakistam');
    await page.locator('#permanentAddress').fill('1-89, street 679 pakistan');
    await page.locator('#submit').click();
    await page.waitForTimeout(3000)

    //to verify
    await expect(page.locator('#output')).toBeVisible();
    await expect(page.locator('#userName')).toHaveValue('Taqwa Saboor');
});