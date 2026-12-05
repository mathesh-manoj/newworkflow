import {Page} from '@playwright/test'


export class basepage{

constructor( protected page:Page){}

async open(url : string){
    await this.page.goto(url)
}

async refresh(){
    await this.page.reload()
}

async goback(){
    await this.page.goBack()
}

}

