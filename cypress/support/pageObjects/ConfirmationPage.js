class ConfirmationPage{

    selectcountry(){

        cy.selectCountry()
        // 1️⃣ Type into the input to trigger the dropdown
        //cy.get('#country')
        //.clear()                        // optional: clear existing value
        //.type('Ind');                   // partial text to trigger suggestions

        // 2️⃣ Wait for the suggestions to appear
        //cy.get('.suggestions li', { timeout: 10000 })   // increase timeout if needed; default timeout is 4 seconds
        //.should('be.visible');
        //or you can do:
        //Cypress.config('defaultCommandTimeout', 10000)
          //cy.get('.suggestions li')  
        //.should('be.visible');

        // 3️⃣ Click the desired option
        //cy.get('.suggestions li')
        //.contains('India')
        //.click(); 

    }

    getCountry(){
         
         return cy.get('#country')
         
    }

    validatePurchase(){
        
        return cy.get('.alert.alert-success.alert-dismissible')
    }


    purchase(){
        cy.get('input[value="Purchase"]').click({ force: true });
    }

}
export default ConfirmationPage