describe('Prueba de Navegación y Contacto - Estraitegias', () => {
  
  beforeEach(() => {
    cy.on('uncaught:exception', () => false);
    cy.visit('https://www.estraitegias.com/');
  });

  it('Debe navegar a Contacto, hacer scroll y verificar el email', () => {
    // 1. Clic en el botón Contacto
    cy.contains('Contacto').click();

    // 2. Esperar y verificar la sección por ID
    cy.get('#tab-contact')
      .should('be.visible')
      .scrollIntoView();

    // 3. Buscar el enlace de correo por su atributo nativo de HTML (mailto)
    // Esto es 100% inmune a problemas de mayúsculas, minúsculas o estilos de CSS visuales.
    cy.get('a[href^="mailto:"]')
      .should('be.visible');
  });

});
