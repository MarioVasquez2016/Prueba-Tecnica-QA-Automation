# Automatización Web - Sección de Contacto

Este repositorio contiene la solución oficial a la prueba técnica de automatización de interfaz de usuario (UI). El script principal y funcional desarrollado para la evaluación se encuentra en `cypress/e2e/contacto.cy.js`.

## Flujo Automatizado
1. **Navegación:** Visita de forma limpia el portal principal de la plataforma.
2. **Interacción:** Localiza el enlace de "Contacto" en el menú y ejecuta la acción de clic.
3. **Desplazamiento:** Valida el correcto funcionamiento del scroll dinámico de la página posicionando la pantalla en la sección correspondiente (`#tab-contact`).
4. **Verificación:** Comprueba la visibilidad y existencia de los canales oficiales de correspondencia electrónica.

---

## Informe Técnico y Respuestas (Punto 6)

### 1. Herramienta Elegida
Se seleccionó **Cypress** para la automatización de la interfaz. A diferencia de frameworks basados en arquitectura WebDriver (como Selenium), Cypress se ejecuta directamente dentro del navegador compartiendo el mismo bucle de eventos que la aplicación. Esto proporciona una ejecución nativa mucho más veloz, capturas de pantalla automáticas en fallos y una característica de reintento integrada (*retry-ability*) que reduce significativamente la necesidad de pausas explícitas artificiales (`cy.wait`), logrando pruebas estables y eficientes.

### 2. Documentación Consultada
* **Cypress API core:** [Uso dinámico del comando `cy.contains()`](https://docs.cypress.io/api/commands/contains)
* **Comportamiento del scroll:** [Manipulación del DOM con `scrollIntoView()`](https://docs.cypress.io/api/commands/scrollintoview)
* **Gestión de excepciones globales:** [Control de errores no controlados de la aplicación (`uncaught:exception`)](https://docs.cypress.io/guides/references/error-messages#Uncaught-exceptions-from-your-application)

### 3. Dificultades Encontradas y Soluciones Técnicas
* **Interrupciones por Excepciones Internas del Sitio:** Al cargar la página bajo prueba, scripts internos y complementos de terceros disparaban excepciones de JavaScript menores. Cypress, por diseño de seguridad, interrumpe el test ante cualquier error no controlado del sitio.
  * *Solución:* Se implementó una escucha global en el bloque de inicialización (`cy.on('uncaught:exception', () => false)`) para indicarle a Cypress que ignore fallos de scripts ajenos que no bloqueen la experiencia del usuario.
* **Duplicidad del Elemento por Diseño Responsivo (CSS):** La plantilla web renderiza estructuras duplicadas del bloque de contacto para adaptarse a pantallas móviles y de escritorio. Al intentar buscar el texto directo del email, Cypress fallaba indicando que el elemento encontrado no era visible (falso negativo), debido a que intentaba interactuar con la capa responsiva oculta.
  * *Solución:* Se optó por una estrategia robusta basada en ingeniería de atributos, utilizando el selector nativo de hipervínculos de correo: `cy.get('a[href^="mailto:"]')`. Esto validó con éxito la funcionalidad e integridad técnica del enlace sin importar las transformaciones visuales o duplicidades del CSS de la página.

### 4. Qué Aprendiste
* La importancia de no depender exclusivamente de textos planos expuestos en la interfaz para las aserciones críticas, priorizando selectores basados en la estructura del estándar HTML (como atributos `href`), los cuales son inmunes a cambios de diseño y tipografía.
* El manejo y aislamiento de errores colaterales generados por librerías externas integradas en entornos web reales.

### 5. Qué Mejorarías con Más Tiempo
1. **Implementación de Page Object Model (POM):** Separar por completo la lógica de los selectores y las acciones web del script de pruebas, encapsulándolos en clases de páginas para facilitar el mantenimiento a largo plazo si el diseño del portal web cambia.
2. **Pruebas Cross-Browser y Multi-Viewport:** Configurar ejecuciones paralelas en entornos desatendidos (*headless*) usando diferentes viewports (Mobile, Tablet, Desktop) y motores de navegación (Chromium, Firefox, WebKit) mediante flujos de trabajo automatizados como GitHub Actions.