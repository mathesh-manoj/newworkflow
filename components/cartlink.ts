import { basepage } from "../pages/Basepage";

export class cartlink extends basepage{

    async opencart(){
        await this.page.locator('.shopping_cart_link').click()
    }

}