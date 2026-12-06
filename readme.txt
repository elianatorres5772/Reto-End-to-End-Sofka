RETO END TO END - FLUJO DE COMPRA EN SAUCEDEMO
==============================================

Prueba automatizada E2E del flujo de compra en https://www.saucedemo.com
con Serenity/JS, Playwright, Cucumber y el patrón Screenplay, escrita en
TypeScript.


REQUISITOS
----------

- Node.js 20 o superior.
- pnpm. Si no está instalado: npm install -g pnpm
- Java 17 o superior (solo para generar el reporte HTML de Serenity BDD).
- Conexión a internet (las pruebas se ejecutan contra saucedemo.com).


PASOS PARA EJECUTAR
-------------------

Desde la carpeta del proyecto:

- pnpm install
  Instala las dependencias y descarga la herramienta de Serenity BDD.
- pnpm exec playwright install chromium
  Descarga el navegador que usan las pruebas (solo la primera vez).
- pnpm test
  Borra resultados anteriores, ejecuta los escenarios y genera el
  reporte HTML, aunque alguna prueba falle.
- pnpm test:headed
  Ejecuta los escenarios mostrando el navegador (no genera el reporte).

Otros scripts:

- pnpm test:report   Genera el reporte a partir de la última ejecución.
- pnpm clean         Borra la carpeta target.
- pnpm typecheck     Revisa los tipos de TypeScript sin compilar.

Configuración opcional: copiar .env.example como .env y cambiar los
valores. Por defecto BASE_URL=https://www.saucedemo.com y HEADLESS=true.


DÓNDE VER EL REPORTE
--------------------

- Publicado en línea:
  https://elianatorres5772.github.io/Reto-End-to-End-Sofka/
- Archivos publicados: rama gh-pages del repositorio.
- Copia comprimida: reports/serenity-report.zip
- En local, después de pnpm test: target/site/serenity/index.html

El reporte incluye una captura de pantalla de cada interacción (clics,
textos ingresados, navegación), visible al abrir cada paso del escenario.


CÓMO PUBLICAR UN REPORTE NUEVO
------------------------------

- pnpm test
- pnpm report:publish

El segundo comando sube el contenido de target/site/serenity a la rama
gh-pages.


ESCENARIO Y LO QUE VALIDA
-------------------------

Archivo: features/purchase.feature

- Inicia sesión con standard_user.
- Agrega 2 productos al carrito.
- Verifica que en el carrito estén los productos agregados.
- Completa el formulario de checkout (nombre, apellido, código postal).
- Verifica que en el resumen de la orden estén los mismos productos.
- Verifica que el total sea igual al subtotal más el impuesto.
- Finaliza la compra y verifica el mensaje de confirmación.

Es un Scenario Outline y se ejecuta con 2 combinaciones de productos
(tabla Examples):

- Sauce Labs Backpack y Sauce Labs Bike Light
- Sauce Labs Bolt T-Shirt y Sauce Labs Fleece Jacket


ESTRUCTURA DEL PROYECTO
-----------------------

features/
    purchase.feature               Escenario en Gherkin
    step-definitions/
        purchase.steps.ts          Conecta los pasos con tareas y preguntas
src/screenplay/
    tasks/                         OpenSauceDemo, Login, AddProducts,
                                   OpenCart, Checkout, FinishPurchase
    questions/                     CartProducts, OverviewProducts,
                                   OrderSummary
    ui/                            Selectores de cada página: LoginUI,
                                   InventoryUI, CartUI,
                                   CheckoutInformationUI,
                                   CheckoutOverviewUI, CheckoutCompleteUI
    models/
        Customer.ts                Datos del comprador
src/support/
    serenity.config.ts             Reportes, capturas y navegador
    Actors.ts                      Habilidades del actor
    parameters.ts                  Parámetros {actor} y {pronoun}
    config.ts                      Variables de entorno
reports/
    serenity-report.zip            Copia comprimida del último reporte
cucumber.js                        Configuración de Cucumber
tsconfig.json                      Configuración de TypeScript
.env.example                       Variables de entorno de ejemplo
readme.txt                         Este archivo
conclusiones.txt                   Conclusiones y hallazgos


DECISIONES DE DISEÑO
--------------------

- Patrón Screenplay: el actor realiza tareas (tasks) y hace preguntas
  (questions); los selectores viven solo en ui/. Si cambia un selector se
  toca un solo archivo.
- Selectores XPath con el atributo data-test y la etiqueta real del
  elemento, por ejemplo //input[@data-test="username"]. No dependen de
  clases ni ids de estilo.
- Los productos elegidos se guardan en las notas del actor y se usan
  para validarlos en el carrito y en el resumen de la orden.
- El total se compara en centavos (enteros) para evitar errores de
  precisión decimal de JavaScript.
