import test, { request } from "@playwright/test";



test("get the data drom api ", async({request})=>{

const response = await request.post("http://localhost:3000/api/students/",{


headers:{
    'Content-Type':'application/json',
    Authorization:'Bearer my_secret_token_123'
},
data:{

        "name": "Manojkumar",
        "rollNumber": "AT01234",
        "age": 29,
        "department": "Automation testing",
        "email": "Pondicherry@university.edu"
     

}


})

console.log(await response.json())

})