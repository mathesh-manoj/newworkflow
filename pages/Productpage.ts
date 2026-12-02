import { expect } from "@playwright/test";

import { basepage } from "./Basepage";

export class productpage extends basepage{

async verifyurl(){
     

    await this.page.waitForURL("**/inventory.html")
    await expect(this.page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await this.page.waitForLoadState('load')
    const title = this.page.getByText("Products")
    await title.waitFor({state:"visible"})
}

async addproduct(){

await this.page.locator("#add-to-cart-sauce-labs-bike-light").click()

}

}

