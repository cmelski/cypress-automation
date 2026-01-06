// cypress - Spec
/// <reference types="Cypress" />
import HomePage from '../../support/pageObjects/HomePage';
import CartPage from '../../support/pageObjects/CartPage';
import ProductPage from '../../support/pageObjects/ProductPage';
import ConfirmationPage from '../../support/pageObjects/ConfirmationPage';
describe("Ecommerce suite framework", function()

{
    //load the data using cy.fixture and it will be used for all tests in this suite
    before(function(){

        cy.fixture('example').then(function(data){
            //this applies to the entire file
            this.data=data
            this.homepage = new HomePage()

        })
    })

    it("EndToEnd Ecommerce Framework", function()

    {
      
        //login
        
        this.homepage.goto(Cypress.env('url')+'loginpagePractise/')
        const productPage = this.homepage.login(this.data.username, this.data.password)
        cy.log(this.data.username)

        

        //Product Page
       //assert shop page is loaded
       cy.url().should('include', 'shop')
       //or cy.contains('Shop Name').should('be.visible')
       //cy.pause()
       productPage.getProductCount().should('have.length', 4)
       productPage.selectProduct(this.data.product1, this.data.product2)
       productPage.getCartCount().invoke('text').should('contain', String(this.data.numberOfProducts))
       
        //go to cart page
        const cartPage = productPage.gotocart()

        //validate cart
        cartPage.sumOfProducts(this.data.numberOfProducts).then(function($sum) {
            expect($sum).to.be.lessThan(200000)

        })
        
        //click checkout
        const confirmationPage = cartPage.gotocheckout()
        
        confirmationPage.selectcountry()
        confirmationPage.getCountry().should('have.value', 'India');
        
        //click purchase
        confirmationPage.purchase()

        confirmationPage.validatePurchase().invoke('text').should('include', 'Success')


    }

)
}

)