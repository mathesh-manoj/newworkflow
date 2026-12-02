import {test} from "@playwright/test"
import testdata from "../datas/credentials.json"



const users = [

{

"username":"standard_user",
"password":"secret_sauce"

},
{
    "username":"problem_user",
    "password":"secret_sauce"

},
{
    "username":"performance_glitch_user",
    "password":"secret_sauce"

},
{
    "username":"visual_user",
    "password":"secret_sauce"

}

]
// const users = testdata.users
// const users = testdata.users
// const users = testdata.users


// the code will be updated to feature branch 

for (const data of users){

test(`json validation ${data.username}`,async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.getByPlaceholder("Username").fill(data.username)
    await page.getByPlaceholder("Password").fill(data.password)
    await page.locator("#login-button").click()
})


}