import {test,expect } from '@playwright/test'



test("Network Mocking",async({page})=>{

await page.route("http://localhost:3000/api/students",async(route)=>{

await route.fulfill({

    status: 200,
    contentType: "application/json",
    body: JSON.stringify([

        {
             id : 1,
             name : "Mathesh",
             age:29,
             course:"playwrigh"
        },
        {
             id : 2,
             name : "Manojkumar",
             age:39,
             course:"playwright -automation"
        }

    ])

});

});


const response = await page.evaluate(async ()=> {
    const response = await fetch("http://localhost:3000/api/students");
    return await response.json()
})


console.log(response)

})