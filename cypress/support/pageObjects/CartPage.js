import ConfirmationPage from "./ConfirmationPage"

class CartPage{

    gotocheckout(){
        cy.get('.btn.btn-success').click()
        return new ConfirmationPage()
    }

    sumOfProducts(numberOfProducts){
        //assert length of table rows in the table body is 2 more than the number of products added (in this test this is 4)
        cy.get('table tbody tr').should('have.length', numberOfProducts + 2)

        // sum of the rows total price
        let sum = 0
        return cy.get('tr td:nth-child(4) strong').each(($el) => {

           //this replace removes all characters except digits
            var productSum = $el.text().replace(/\D/g, '')
            //or split
            //var productSum = $el.text().split(' ')[1]
            sum = sum + Number(productSum)

        }).then(() => {
            return cy.wrap(sum)

        })

    }

}
export default CartPage