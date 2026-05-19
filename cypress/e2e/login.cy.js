describe('Pruebas de Autenticación - Portal Web', () => {

    // Antes de cada caso de prueba, visitamos la página de login
    beforeEach(() => {
        cy.visit('https://the-internet.herokuapp.com/login');
    });

    it('Debería iniciar sesión con credenciales válidas', () => {
        // 1. Localizar el campo de usuario por su ID (#username) y escribir
        cy.get('#username').type('tomsmith');

        // 2. Localizar el campo de contraseña por su ID (#password) y escribir
        cy.get('#password').type('SuperSecretPassword!');

        // 3. Hacer clic en el botón de submit (Login)
        cy.get('button[type="submit"]').click();

        // 4. ASERCIÓN: Validar que el inicio de sesión fue exitoso
        cy.get('#flash')
          .should('be.visible')
          .and('contain', 'You logged into a secure area!');
    });

    it('Debería mostrar un mensaje de error con credenciales inválidas', () => {
        cy.get('#username').type('usuario_falso');
        cy.get('#password').type('clave_incorrecta');
        cy.get('button[type="submit"]').click();

        // ASERCIÓN: Validar el flujo alterno / mensaje de error
        cy.get('#flash')
          .should('be.visible')
          .and('contain', 'Your username is invalid!');
    });
});
