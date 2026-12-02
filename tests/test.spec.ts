


// test('Verify inventory page verify the  user', async ({ page }) => {

//     await page.goto('https://www.saucedemo.com/inventory.html');

//  });

import { test } from '../fixtures/login.fixture';

test("Inventory", async ({ page })=>{

    await page.click("#react-burger-menu-");

});


