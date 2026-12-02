import test, { request } from "@playwright/test";



test("get the data drom api ", async({request})=>{

const response = await request.get("http://localhost:3000/api/students/")

console.log(await response.json())


})