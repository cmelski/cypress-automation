import ProductPage from "./ProductPage";

class HomePage {

    goto(url){
        cy.visit(url)
    }

  login(username,password) {
    cy.get("#username").clear().type(username);
    cy.get("#password").clear().type(password);
    cy.get('input[type="radio"][value="user"').check()
    //acknowledge custom confirm popup
    cy.get(".modal.fade.show")
    cy.contains("button", "Okay").click(); // clicks “Okay”
    cy.get("select")
      .select("consult", { force: true })
      
    cy.get("#terms").check({ force: true })
    cy.get("#signInBtn").click({ force: true });
    return new ProductPage()
  }


}
export default HomePage;
