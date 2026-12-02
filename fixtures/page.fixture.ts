import {test,expect} from '@playwright/test'
import { loginpage } from '../pages/Loginpage'
import { productpage } from '../pages/Productpage'
import { cartpage } from '../pages/Cartpage'
import { checkout } from '../pages/Checkoutpage'
import { cartlink } from '../components/cartlink'

type pagefixture = {

LoginPage : loginpage,
ProductPage:productpage
CartPage:cartpage
CheckoutPage:checkout
Cartlink: cartlink;

}

export const inventory = test.extend<pagefixture>({
LoginPage:async({page},use)=>{await use(new loginpage(page))},
ProductPage:async({page},use)=>{await use(new productpage(page))},
CartPage:async({page},use)=>{await use(new cartpage(page))},
CheckoutPage:async({page},use)=>{await use(new checkout(page))},
Cartlink:async({page},use)=>{await use(new cartlink(page))}

})

export {expect}