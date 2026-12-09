import {createBdd} from 'playwright-bdd';

import {expect} from '@playwright/test';

import { loginpage } from '../../pages/Loginpage';


const {Given, When, Then } = createBdd();

Given('the user is on the login page', async ({page}) => {
  const login = new loginpage(page)
await login.open("https://www.saucedemo.com/")

});

When('the user is enter the valid credentials', async ({page}) => {
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

}); 

Then('click the login button', async ({page}) => {
  
 const button = new loginpage(page)
 await button.loginbutton()
  
});

Then('the inventory page should be display', async ({page}) => {
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});


When('the user is enter the invalid credentials', async ({page}) => {
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'sadlfnas');  
});

Then('the login error messge should be shown', async ({page}) => {
  await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
} )

When('a user enter {string} and {string}', async ({page}, username:string, password:string) => {
  await page.fill('#user-name', username);
  await page.fill('#password', password);
})

Then("the login result shoube be {string}", async ({page}, result:string) => {
  if(result === "success"){
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  }else{
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
  }
} )

When("the user enter the following credetnials",async ({page},dataTable)=> {

 const credentials = dataTable.hashes()[0]
 await page.getByPlaceholder("Username").fill(credentials.username)
 await page.getByPlaceholder("password").fill(credentials.password)
})

Then("the inventory page shoube be display",async({page})=>{

await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

})


When ("the user enter the username {string}",async({page},username)=>{
  const login = new loginpage(page)
  await login.username(username)

})

When("the user enter the password {string}",async({page},password)=>{

 const pass = new loginpage(page)
 await pass.password(password)
})