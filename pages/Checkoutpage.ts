import { basepage } from "./Basepage";

export class checkout extends basepage{

    async detials (firstname :string,lastname:string,zip:string){

    await this.page.locator("#first-name").fill(firstname)
    await this.page.locator("#last-name").fill(lastname)
    await this.page.locator("#postal-code").fill(zip)
    await this.page.locator("#continue").click()

    }


    async finish(){
        await this.page.locator("#finish").click()
    }
}