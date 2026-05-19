describe('Suite de Pruebas - Formularios', () => {

    it('Debería registrar un nuevo usuario exitosamente', () => {
        // Aquí va tu código
        cy.visit('https://demoqa.com/automation-practice-form');
        cy.get('#firstName').type('Mario');
        cy.get('#lastName').type('Vasquez');
        cy.get('#userEmail').type('mario@test.com')
          .should('be.visible')
          .and('have.value', 'mario@test.com');

    });

});