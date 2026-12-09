import { basepage } from "./Basepage";



export class loginpage extends basepage{

async username(username:string){

await this.page.locator("#user-name").fill(username)


}

async password(password:string){
    await this.page.locator("#password").fill(password)
    
}

async loginbutton(){
    await this.page.locator("#login-button").click()
}

}


