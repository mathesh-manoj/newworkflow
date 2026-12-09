
import {createBdd} from 'playwright-bdd'


const {Before,After} = createBdd();


Before(async({page})=>{

    console.log("Scenerio execution started")

})

After(async({page})=>{

    console.log("Scenerio execution completed")

})