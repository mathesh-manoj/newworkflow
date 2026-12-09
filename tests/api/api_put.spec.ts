import test, { expect } from "@playwright/test";



test("update student through API", async ({ request }) => {

const response = await request.put("http://localhost:3000/api/students/6acf4bffad15de433f74101f",{


headers:{
    'Content-Type':'application/json',
    Authorization:'Bearer my_secret_token_123'
},
data:{

        "name": "Robert",
        "rollNumber": "Ma110234",
        "age": 30,
        "department": "Playwright-Automation",
        "email": "pondyUniversity@gmail.com"

}


});


console.log(await response.json());

})