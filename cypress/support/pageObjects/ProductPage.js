import CartPage from "./CartPage"

class ProductPage{

    getProductCount(){
        return cy.get('app-card')
    }

    selectProduct(product1, product2){
       
         // add iphone and nokia edge to cart using cypress filter logic
         //use back ticks when using variables inside string literals
         cy.get('app-card').filter(`:contains(${product1})`).then($product => {
             cy.wrap($product).contains('button', 'Add').click()
             
 
         })
 
         cy.get('app-card').filter(`:contains(${product2})`).then($product => {
             cy.wrap($product).contains('button', 'Add').click()
             
 
         })
 
         //to select the first item
         //cy.get('app-card').eq(0).contains('button', 'Add ').click()
    }

    gotocart(){
        cy.get('.nav-link.btn.btn-primary').click()
        return new CartPage()
    }


    getCartCount(){
        
        return cy.get('.nav-link.btn.btn-primary')

    }
}
export default ProductPage