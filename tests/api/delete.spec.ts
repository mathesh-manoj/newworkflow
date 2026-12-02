import test, { expect } from "@playwright/test";



test("update student through API", async ({ request }) => {

const response = await request.delete("http://localhost:3000/api/students/6affd64ee48ddc4b4afbda34",{


headers:{
    'Content-Type':'application/json',
    Authorization:'Bearer my_secret_token_123'
}
});


console.log(await response.json());

})