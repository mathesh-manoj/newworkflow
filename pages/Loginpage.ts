import { basepage } from "./Basepage";



export class loginpage extends basepage{

async login(username:string,password:string){

await this.page.waitForFunction(()=>{
    return document.title === "Swag Labs"
})
await this.page.locator("#user-name").fill(username)
await this.page.locator("#password").fill(password)
await this.page.locator("#login-button").click()

}


}


