// cypress - Spec
/// <reference types="Cypress" />

describe("Ecommerce suite", function()

{

    it("EndToEnd Ecommerce", function()

    {
        const product1 = 'iphone X'
        const product2 = 'Nokia Edge'
        const numberOfProducts = 2
        var product1TotalPriceText = ''
        var product2TotalPriceText = ''
        var cartTotalPriceText = ''
        cy.visit("https://rahulshettyacademy.com/loginpagePractise/")
        //login
        cy.get('#username').clear().type('rahulshettyacademy')
        cy.get('#password').clear().type('learning')
        cy.get('input[type="radio"][value="user"').check().should('be.checked')
        //acknowledge custom confirm popup
        cy.get('.modal.fade.show').should('be.visible');
        cy.contains('button', 'Okay').click();  // clicks “Okay”
        //cy.get('.modal.fade.show').should('not.be.visible');  // wait until it’s gone
        //cy.get('.modal.fade.show', { timeout: 10000 }).should('not.exist');
        cy.get('select').select('consult', { force: true }).should('have.value', 'consult')
        cy.get('#terms').check({force: true}).should('be.checked')
        cy.get('#signInBtn').click({force: true})
        cy.url().should('include', 'shop')

        // add iphone and nokia edge to cart

        cy.get('app-card').each(($el, index, $list) => {
            const productName = $el.find('h4 a').text()
            if(productName === product1 || productName === product2){
                cy.wrap($el).contains('button', 'Add ').click()
            }

        })
        
        //assert 2 items added to cart
        cy.get('.nav-link.btn.btn-primary').invoke('text').should('contain', String(numberOfProducts))
        //go to cart page
        cy.get('.nav-link.btn.btn-primary').click()
        //assert length of table rows in the table body is 2 more than the number of products added (in this test this is 4)
        cy.get('table tbody tr').should('have.length', numberOfProducts + 2)
        //loop through cart and make the quantity of the first row 2 and the quantity of the second row 3
        cy.get('table tbody tr').each(($el, index, $list) => {
            
            if(index===0){
                cy.wrap($el).find('#exampleInputEmail1').clear().type('2')
                //get 1st row and 1st cell
                cy.get('table tbody tr').eq(index).find('td').eq(index).then(($cell) => {
                    // go 3 columns to the right (index + 3) to get product total and extract only digits
                    cy.wrap($cell).next().next().next().invoke('text').then((product1Total) => {
                        product1TotalPriceText = product1Total.replace(/\D/g, '') 
                    });
                 });
            }
            if(index === 1){
                cy.wrap($el).find('#exampleInputEmail1').clear().type('3')
                //get 1st row and 1st cell
                cy.get('table tbody tr').eq(index).find('td').eq(index).then(($cell) => {
                    // go 3 columns to the right (index + 3) to get product total and extract only digits
                    cy.wrap($cell).next().next().next().invoke('text').then((product2Total) => {
                        product2TotalPriceText = product2Total.replace(/\D/g, '') 
                    });
                 });

            }
            //get the cart total price
            if(index === 2){
                //get 1st row and 1st cell
                cy.get('table tbody tr').eq(index).find('td').last().invoke('text').then((cartTotal) => {
                    cartTotalPriceText = cartTotal.replace(/\D/g, '')
                    cy.log(cartTotalPriceText)
                    });

            }

        })

        //assert cartTotalPrice = product1Total + product2Total
        expect(Number(cartTotalPriceText)).to.equal(Number(product1TotalPriceText) + Number(product2TotalPriceText))
        //click checkout
        cy.get('.btn.btn-success').click()
        //dynamic dropdowns
        //cy.get('#country')   // type into the field
        //.clear()
        //.type('ind');

        //cy.get('.suggestions', {timeout: 10000}).should('be.visible')

        //use a space between parent and child locators
        //cy.get('.suggestions li a').each(($el, index, $list) => {
 
           // if($el.text() === 'India') {
                
             //   cy.wrap($el).click({force:true})
                
            //}

        

        //})
        //cy.get('#country').should('have.value', 'India')
        
        // 1️⃣ Type into the input to trigger the dropdown
        cy.get('#country')
        .clear()                        // optional: clear existing value
        .type('Ind');                   // partial text to trigger suggestions

        // 2️⃣ Wait for the suggestions to appear
        cy.get('.suggestions li', { timeout: 10000 })   // increase timeout if needed
        .should('be.visible');

        // 3️⃣ Click the desired option
        cy.get('.suggestions li')
        .contains('India')
        .click();
       

        // 4️⃣ Assert the input value was updated
        cy.get('#country')
        .should('have.value', 'India');
        
        
        cy.get('input[value="Purchase"]').click({ force: true });
        cy.get('.alert.alert-success.alert-dismissible').invoke('text').should('include', 'Success')


        
        
       

       



           

    }

)
}

)