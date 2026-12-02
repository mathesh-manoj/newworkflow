


// test("browser detials ", async ({page,browser,context})=>{

// console.log("Browser detials ", browser.browserType().name());


// // })

// type myfixrure = {username:string}

// const result = test.extend<myfixrure>({username:async({},use)=>{

//     console.log("setup : createion")

//     await use("mathesh")

//     console.log("setup : cleaning ")
// }})



// result("custome fixture", async({username,page})=>{
    
//     console.log("username : ",username)

// })

// import { inventory } from "../fixtures/page.fixture";



// inventory("custome fixture", async({LoginPage,ProductPage,CartPage,Cartlink,CheckoutPage})=>{

//     await LoginPage.open("https://www.saucedemo.com/")
//     await LoginPage.login("standard_user","secret_sauce")


// })
import { test, expect } from "@playwright/test";

test.use({
  storageState: "auth.json"
});

test("Open Products `12 qw  ` Login", async ({ page }) => {

  await page.goto("https://www.saucedemo.com/inventory.html");
  await expect(page.getByText("Products")).toBeVisible();
  
});
