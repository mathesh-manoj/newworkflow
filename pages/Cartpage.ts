import { basepage } from "./Basepage";

export class cartpage extends basepage{

    async checkout(){
        await this.page.locator("#checkout").click()
    }
}