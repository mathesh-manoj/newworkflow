// import {test} from "@playwright/test"
// import * as XLSX from "xlsx"

// const workbook = XLSX.readFile("../datas/usercredentials.xlsx")

// const sheet = workbook.Sheets[workbook.SheetNames[0]]

// const datas = XLSX.utils.sheet_to_json(sheet)


// for (const data of datas){

// test(`json validation ${data.username}`,async({page})=>{

//     await page.goto("https://www.saucedemo.com/")
//     await page.getByPlaceholder("Username").fill(data.username)
//     await page.getByPlaceholder("Password").fill(data.password)
//     await page.locator("#login-button").click()
// })


// }