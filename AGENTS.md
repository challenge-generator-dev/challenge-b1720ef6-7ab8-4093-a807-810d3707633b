# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición de Catálogo de Productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript / Express 4 |
| Patron arquitectonico | Capas con puertos y adaptadores (dominio, aplicación, infraestructura) sobre Express, con raíz de composición, DTOs separados de la entidad y manejo de errores centralizado en un middleware final |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- tsx 4.23.16
- zod 4.6.7
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de Endpoints**: Endpoints REST funcionales para el catálogo de productos.
- **Fase 2 — Validación y Manejo de Errores**: Endpoints REST con validación de entrada y manejo centralizado de errores.
- **Fase 3 — Pruebas Unitarias**: Suite de pruebas unitarias con Jest para los endpoints, la validación, el manejo de errores y la lógica de negocio, apoyada en ProductPresenter como pieza core verificable para fijar la representación pública del catálogo.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/catalog/ProductCatalogService.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/controllers/ProductController.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/inMemory/InMemoryProductRepository.ts` — La pieza p3 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/validation/ProductValidationRules.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middleware/httpErrorHandler.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/presenters/ProductPresenter.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (31)

- `package.json`
- `tsconfig.json`
- `src/domain/models/Product.ts`
- `src/domain/models/ProductQuery.ts`
- `src/domain/models/ProductResponse.ts`
- `src/domain/models/HttpErrorResponse.ts`
- `src/domain/errors/ValidationError.ts`
- `src/domain/errors/ProductNotFoundError.ts`
- `src/application/catalog/ProductCatalogService.ts`
- `src/infrastructure/http/controllers/ProductController.ts`
- `src/infrastructure/persistence/inMemory/InMemoryProductRepository.ts`
- `src/application/validation/ProductValidationRules.ts`
- `src/infrastructure/http/middleware/httpErrorHandler.ts`
- `src/application/presenters/ProductPresenter.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/errors/InvalidProductError.ts`
- `src/domain/ports/ProductRepository.ts`
- `src/domain/ports/ProductWriteRepository.ts`
- `src/domain/ports/CatalogService.ts`
- `src/domain/ports/RequestValidator.ts`
- `src/application/catalog/ProductCommandService.ts`
- `src/infrastructure/http/controllers/ProductCommandController.ts`
- `src/infrastructure/http/validation/validateProductPayload.ts`
- `src/infrastructure/http/routes/productRoutes.ts`
- `src/infrastructure/http/routes/productCommandRoutes.ts`
- `src/composition/dependencies.ts`
- `src/app.ts`
- `src/main.ts`
- `src/server.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain` (presente)
- `src/domain/models` (presente)
- `src/domain/errors` (presente)
- `src/domain/ports` (presente)
- `src/application` (presente)
- `src/application/catalog` (presente)
- `src/application/validation` (presente)
- `src/application/presenters` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/persistence/inMemory` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/http/controllers` (presente)
- `src/infrastructure/http/middleware` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/http/validation` (presente)
- `src/composition` (presente)
- `src/__tests__` (ausente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Capas con puertos y adaptadores (dominio, aplicación, infraestructura) sobre Express, con raíz de composición, DTOs separados de la entidad y manejo de errores centralizado en un middleware final**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e c2-2)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
