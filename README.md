# Exposición de Catálogo de Productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los nombres de productos no pueden ser duplicados y los precios no pueden ser negativos. El sistema debe manejar errores de validación y otros errores de manera centralizada.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de Endpoints

**Objetivo:** Definir y exponer los endpoints REST para el catálogo de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Crea los endpoints necesarios para listar, crear, actualizar y eliminar productos.
- Asegúrate de que los nombres de productos sean únicos y los precios no sean negativos.

**Entregable:** Endpoints REST funcionales para el catálogo de productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo estructurar la información de los productos.
- Piensa en cómo manejar los errores de validación.

</details>

### Fase 2: Validación y Manejo de Errores

**Objetivo:** Implementar la validación de entrada y el manejo centralizado de errores.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agrega validaciones para asegurar que los nombres de productos sean únicos y los precios no sean negativos.
- Implementa un manejo centralizado de errores para los endpoints.

**Entregable:** Endpoints REST con validación de entrada y manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Investiga sobre las mejores prácticas para la validación de datos en Express.
- Considera cómo centralizar el manejo de errores para mantener el código limpio y mantenible.

</details>

### Fase 3: Pruebas Unitarias

**Objetivo:** Escribir pruebas unitarias para los endpoints y la lógica de negocio.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Extrae de ProductController la construcción de la representación pública de productos hacia ProductPresenter, sin cambiar las rutas, los estados HTTP ni el contrato JSON existente.
- Implementa pruebas unitarias con Jest para ProductCatalogService, ProductController, InMemoryProductRepository, ProductValidationRules y httpErrorHandler, usando dobles para los puertos y objetos req/res/next simulados.
- Incluye en la suite los recorridos exitosos y los casos 400, 404 y 500, además de las fallas de colaboradores y la delegación cuando la respuesta ya comenzó.
- Prueba ProductPresenter directamente con productos completos, colecciones vacías, campos opcionales ausentes y productos sin identidad; las pruebas no deben levantar un servidor ni depender de servicios externos.

**Entregable:** Suite de pruebas unitarias con Jest para los endpoints, la validación, el manejo de errores y la lógica de negocio, apoyada en ProductPresenter como pieza core verificable para fijar la representación pública del catálogo.

<details>
<summary>Pistas de conocimiento</summary>

- Familiarízate con las funcionalidades de Jest para escribir pruebas efectivas.
- Considera cómo estructurar tus pruebas para cubrir todos los casos posibles.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cómo se usan en este reto?
- **paraQueSirve**: ¿Para qué sirven las validaciones y el manejo de errores en los endpoints REST?
- **comoSeUsa**: ¿Cómo se usan las pruebas unitarias para asegurar la funcionalidad de los endpoints?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al validar la entrada de datos y cómo se manejan?

## Criterios de Evaluacion

- Definición y exposición de endpoints REST para el catálogo de productos.
- Implementación de validaciones para asegurar la unicidad de nombres y la positividad de precios.
- Manejo centralizado de errores en los endpoints REST.
- Escritura de pruebas unitarias para los endpoints y la lógica de negocio usando Jest.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de Endpoints | Casos de uso del catálogo y reglas de negocio independientes de Express | `src/application/catalog/ProductCatalogService.ts:ProductCatalogService` | GET /products devuelve estado 200 y la colección de productos obtenida mediante el puerto ProductRepository.; GET /products/:id devuelve estado 200 y el producto cuando el identificador existe.; Un identificador inexistente produce ProductNotFoundError en la lógica de negocio y las rutas propagan los fallos mediante next sin ocultarlos.; El adaptador InMemoryProductRepository puede sustituirse por otro adaptador sin modificar ProductCatalogService ni ProductController. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | Diseño de endpoints Express y delegación mediante puertos | `src/infrastructure/http/controllers/ProductController.ts:ProductController` | GET /products devuelve estado 200 y la colección de productos obtenida mediante el puerto ProductRepository.; GET /products/:id devuelve estado 200 y el producto cuando el identificador existe.; Un identificador inexistente produce ProductNotFoundError en la lógica de negocio y las rutas propagan los fallos mediante next sin ocultarlos.; El adaptador InMemoryProductRepository puede sustituirse por otro adaptador sin modificar ProductCatalogService ni ProductController. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de Endpoints | Implementación de un adaptador de salida sustituible y datos deterministas | `src/infrastructure/persistence/inMemory/InMemoryProductRepository.ts:InMemoryProductRepository` | GET /products devuelve estado 200 y la colección de productos obtenida mediante el puerto ProductRepository.; GET /products/:id devuelve estado 200 y el producto cuando el identificador existe.; Un identificador inexistente produce ProductNotFoundError en la lógica de negocio y las rutas propagan los fallos mediante next sin ocultarlos.; El adaptador InMemoryProductRepository puede sustituirse por otro adaptador sin modificar ProductCatalogService ni ProductController. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Validación y Manejo de Errores | Validación y normalización de entradas antes de ejecutar casos de uso | `src/application/validation/ProductValidationRules.ts:ProductValidationRules` | Las peticiones con identificadores o parámetros de consulta inválidos reciben una respuesta 400 uniforme y no invocan el caso de uso.; Un producto inexistente se traduce en una respuesta 404 con código PRODUCT_NOT_FOUND.; Los errores no controlados se traducen en una respuesta 500 genérica que no expone mensajes internos ni trazas.; Las rutas y el middleware de errores propagan las fallas a un único punto de manejo, sin respuestas de error duplicadas ni bloques try/catch repetidos por endpoint. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Validación y Manejo de Errores | Mapeo centralizado de errores de dominio e infraestructura a respuestas HTTP | `src/infrastructure/http/middleware/httpErrorHandler.ts:httpErrorHandler` | Las peticiones con identificadores o parámetros de consulta inválidos reciben una respuesta 400 uniforme y no invocan el caso de uso.; Un producto inexistente se traduce en una respuesta 404 con código PRODUCT_NOT_FOUND.; Los errores no controlados se traducen en una respuesta 500 genérica que no expone mensajes internos ni trazas.; Las rutas y el middleware de errores propagan las fallas a un único punto de manejo, sin respuestas de error duplicadas ni bloques try/catch repetidos por endpoint. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Pruebas Unitarias | Mapeo verificable del modelo de dominio al contrato público REST | `src/application/presenters/ProductPresenter.ts:ProductPresenter` | La suite de Jest cubre el listado, el detalle, la validación de entrada, los errores 400, 404 y 500 y las reglas de negocio sin utilizar red ni almacenamiento externo.; Las pruebas aíslan ProductRepository y los demás puertos mediante dobles controlados, por lo que una falla de infraestructura no se confunde con una regla de negocio.; ProductPresenter conserva el contrato JSON de los endpoints, mantiene el orden del catálogo y no expone atributos internos.; Todos los casos de aceptación de las seis piezas se ejecutan como pruebas automatizadas y la suite finaliza sin fallas. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
