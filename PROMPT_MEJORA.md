# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/catalog/ProductCatalogService.ts` — La pieza p1 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/controllers/ProductController.ts` — La pieza p2 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/inMemory/InMemoryProductRepository.ts` — La pieza p3 (fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/validation/ProductValidationRules.ts` — La pieza p4 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middleware/httpErrorHandler.ts` — La pieza p5 (fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/presenters/ProductPresenter.ts` — La pieza p6 (fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores (corrida e2e c2-2)

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición de Catálogo de Productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de Endpoints — objetivo: Definir y exponer los endpoints REST para el catálogo de productos. — entregable (NO resolver): Endpoints REST funcionales para el catálogo de productos.
- Fase 2: Validación y Manejo de Errores — objetivo: Implementar la validación de entrada y el manejo centralizado de errores. — entregable (NO resolver): Endpoints REST con validación de entrada y manejo centralizado de errores.
- Fase 3: Pruebas Unitarias — objetivo: Escribir pruebas unitarias para los endpoints y la lógica de negocio. — entregable (NO resolver): Suite de pruebas unitarias con Jest para los endpoints, la validación, el manejo de errores y la lógica de negocio, apoyada en ProductPresenter como pieza core verificable para fijar la representación pública del catálogo.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "tsx": "4.23.16",
    "zod": "4.6.7"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/Product.ts ===
export interface ProductAttributes {
  id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
}

export interface ProductSnapshot {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export type ProductChanges = Partial<Omit<ProductAttributes, 'id'>>;

/**
 * Entidad central del catálogo. Las invariantes viven en el dominio para que
 * ningún adaptador pueda persistir un producto con nombre vacío o precio negativo.
 */
export class Product {
  public id: string;
  public name: string;
  public price: number;
  public stock: number;
  public category: string;

  constructor(attributes: ProductAttributes);
  constructor(
    id: string,
    name: string,
    price: number,
    stock: number,
    category?: string
  );
  constructor(
    idOrAttributes: string | ProductAttributes,
    name?: string,
    price?: number,
    stock?: number,
    category?: string
  ) {
    const attributes: ProductAttributes =
      typeof idOrAttributes === 'string'
        ? {
            id: idOrAttributes,
            name: name as string,
            price: price as number,
            stock: stock as number,
            category
          }
        : idOrAttributes;

    this.id = Product.normalizeId(attributes.id);
    this.name = Product.normalizeName(attributes.name);
    this.price = Product.normalizePrice(attributes.price);
    this.stock = Product.normalizeStock(attributes.stock);
    this.category = Product.normalizeCategory(attributes.category);
  }

  static create(attributes: ProductAttributes): Product;
  static create(
    id: string,
    name: string,
    price: number,
    stock: number,
    category?: string
  ): Product;
  static create(
    idOrAttributes: string | ProductAttributes,
    name?: string,
    price?: number,
    stock?: number,
    category?: string
  ): Product {
    if (typeof idOrAttributes === 'string') {
      return new Product(
        idOrAttributes,
        name as string,
        price as number,
        stock as number,
        category
      );
    }

    return new Product(idOrAttributes);
  }

  static fromPrimitives(attributes: ProductAttributes): Product {
    return new Product(attributes);
  }

  static fromSnapshot(snapshot: ProductSnapshot): Product {
    return new Product(snapshot);
  }

  static isValidName(name: unknown): name is string {
    return typeof name === 'string' && name.trim().length > 0;
  }

  static isValidPrice(price: unknown): price is number {
    return (
      typeof price === 'number' && Number.isFinite(price) && price >= 0
    );
  }

  validate(): void {
    this.id = Product.normalizeId(this.id);
    this.name = Product.normalizeName(this.name);
    this.price = Product.normalizePrice(this.price);
    this.stock = Product.normalizeStock(this.stock);
    this.category = Product.normalizeCategory(this.category);
  }

  isValid(): boolean {
    try {
      this.validate();
      return true;
    } catch {
      return false;
    }
  }

  rename(name: string): void {
    this.name = Product.normalizeName(name);
  }

  changePrice(price: number): void {
    this.price = Product.normalizePrice(price);
  }

  changeStock(stock: number): void {
    this.stock = Product.normalizeStock(stock);
  }

  update(changes: ProductChanges): void {
    const candidate = this.withChanges(changes);
    this.name = candidate.name;
    this.price = candidate.price;
    this.stock = candidate.stock;
    this.category = candidate.category;
  }

  withChanges(changes: ProductChanges): Product {
    return new Product({
      id: this.id,
      name: changes.name ?? this.name,
      price: changes.price ?? this.price,
      stock: changes.stock ?? this.stock,
      category: changes.category ?? this.category
    });
  }

  hasStock(quantity: number): boolean {
    return (
      Number.isInteger(quantity) &&
      quantity > 0 &&
      this.stock >= quantity
    );
  }

  isAvailable(): boolean {
    return this.stock > 0;
  }

  toSnapshot(): ProductSnapshot {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
      category: this.category
    };
  }

  toPrimitives(): ProductSnapshot {
    return this.toSnapshot();
  }

  toJSON(): ProductSnapshot {
    return this.toSnapshot();
  }

  private static normalizeId(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new TypeError('Product id is required');
    }

    return id.trim();
  }

  private static normalizeName(name: string): string {
    if (!Product.isValidName(name)) {
      throw new Error('Product name cannot be empty');
    }

    return name.trim();
  }

  private static normalizePrice(price: number): number {
    if (!Product.isValidPrice(price)) {
      throw new RangeError('Product price must be a non-negative number');
    }

    return price;
  }

  private static normalizeStock(stock: number): number {
    if (
      typeof stock !== 'number' ||
      !Number.isFinite(stock) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      throw new RangeError('Product stock must be a non-negative integer');
    }

    return stock;
  }

  private static normalizeCategory(category?: string): string {
    if (category === undefined || category === null) {
      return '';
    }

    if (typeof category !== 'string') {
      throw new TypeError('Product category must be a string');
    }

    return category.trim();
  }
}

export default Product;

// === ARCHIVO: src/domain/models/ProductQuery.ts ===
export interface ProductQueryParams {
  category?: string;
  limit?: number | string;
}

export interface ProductQuerySource {
  category?: unknown;
  limit?: unknown;
  [key: string]: unknown;
}

/**
 * Parámetros de consulta del catálogo. Conserva los valores tal como llegan
 * para que la capa de validación pueda rechazar límites inválidos sin que el
 * dominio dependa de Express ni de sus tipos de query string.
 */
export class ProductQuery {
  static readonly DEFAULT_LIMIT = 50;
  static readonly MAX_LIMIT = 100;

  public category?: string;
  public limit?: number;

  constructor(params?: ProductQuerySource);
  constructor(category?: string, limit?: number | string);
  constructor(
    paramsOrCategory?: ProductQuerySource | string,
    positionalLimit?: number | string
  ) {
    if (typeof paramsOrCategory === 'string') {
      this.category = ProductQuery.normalizeCategory(paramsOrCategory);
      this.limit = ProductQuery.parseLimit(positionalLimit);
      return;
    }

    if (
      paramsOrCategory !== undefined &&
      paramsOrCategory !== null &&
      typeof paramsOrCategory === 'object'
    ) {
      this.category = ProductQuery.normalizeCategory(
        ProductQuery.firstValue(paramsOrCategory.category)
      );
      this.limit = ProductQuery.parseLimit(
        ProductQuery.firstValue(paramsOrCategory.limit)
      );
    }
  }

  static from(params?: ProductQuerySource): ProductQuery {
    return new ProductQuery(params);
  }

  static fromRequestQuery(
    query: Record<string, unknown> | undefined
  ): ProductQuery {
    if (query === undefined || query === null) {
      return new ProductQuery();
    }

    return new ProductQuery({
      category: ProductQuery.firstValue(query.category),
      limit: ProductQuery.firstValue(query.limit)
    });
  }

  static normalizeCategory(value: unknown): string | undefined {
    if (typeof value !== 'string') {
      return undefined;
    }

    const category = value.trim();
    return category.length > 0 ? category : undefined;
  }

  static parseLimit(value: unknown): number | undefined {
    if (typeof value === 'number') {
      return Number.isFinite(value) ? value : undefined;
    }

    if (typeof value !== 'string' || value.trim().length === 0) {
      return undefined;
    }

    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  static isValidLimit(value: unknown): value is number {
    return (
      typeof value === 'number' &&
      Number.isInteger(value) &&
      value > 0 &&
      value <= ProductQuery.MAX_LIMIT
    );
  }

  private static firstValue(value: unknown): unknown {
    if (Array.isArray(value)) {
      return value.length > 0 ? value[0] : undefined;
    }

    return value;
  }
}

export default ProductQuery;

// === ARCHIVO: src/domain/models/ProductResponse.ts ===
export interface ProductResponseSource {
  id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
}

export interface ProductResponseSnapshot {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

/**
 * Contrato público de un producto. Se mantiene separado de la entidad para
 * que cambios internos de persistencia no alteren la respuesta REST.
 */
export class ProductResponse {
  public id: string;
  public name: string;
  public price: number;
  public stock: number;
  public category: string;

  constructor(source: ProductResponseSource);
  constructor(
    id: string,
    name: string,
    price: number,
    stock: number,
    category?: string
  );
  constructor(
    sourceOrId: ProductResponseSource | string,
    name?: string,
    price?: number,
    stock?: number,
    category?: string
  ) {
    const source: ProductResponseSource =
      typeof sourceOrId === 'string'
        ? {
            id: sourceOrId,
            name: name as string,
            price: price as number,
            stock: stock as number,
            category
          }
        : sourceOrId;

    this.id = source.id;
    this.name = source.name;
    this.price = source.price;
    this.stock = source.stock;
    this.category = source.category ?? '';
  }

  static fromProduct(product: ProductResponseSource): ProductResponse {
    return new ProductResponse(product);
  }

  static fromEntity(product: ProductResponseSource): ProductResponse {
    return new ProductResponse(product);
  }

  static fromPrimitives(product: ProductResponseSource): ProductResponse {
    return new ProductResponse(product);
  }

  static toSnapshot(
    product: ProductResponseSource
  ): ProductResponseSnapshot {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category ?? ''
    };
  }

  static toJSON(product: ProductResponseSource): ProductResponseSnapshot {
    return ProductResponse.toSnapshot(product);
  }
}

export default ProductResponse;

// === ARCHIVO: src/domain/models/HttpErrorResponse.ts ===
export interface HttpErrorBody {
  code: string;
  message: string;
}

export interface HttpErrorResponseShape {
  error: HttpErrorBody;
}

/**
 * Cuerpo uniforme de error. El código es estable para los clientes; el mensaje
 * debe ser seguro y nunca incluir stack traces ni detalles internos.
 */
export class HttpErrorResponse {
  public error: HttpErrorBody;

  constructor(error: HttpErrorBody);
  constructor(code: string, message: string);
  constructor(response: HttpErrorResponseShape);
  constructor(
    errorOrCodeOrResponse: HttpErrorBody | HttpErrorResponseShape | string,
    message?: string
  ) {
    if (typeof errorOrCodeOrResponse === 'string') {
      this.error = {
        code: errorOrCodeOrResponse,
        message:
          message ?? 'The request could not be completed safely'
      };
      return;
    }

    if ('error' in errorOrCodeOrResponse) {
      this.error = {
        code: errorOrCodeOrResponse.error.code,
        message: errorOrCodeOrResponse.error.message
      };
      return;
    }

    this.error = {
      code: errorOrCodeOrResponse.code,
      message: errorOrCodeOrResponse.message
    };
  }

  static fromCode(code: string, message: string): HttpErrorResponse {
    return new HttpErrorResponse(code, message);
  }

  static fromBody(error: HttpErrorBody): HttpErrorResponse {
    return new HttpErrorResponse(error);
  }

  static fromShape(response: HttpErrorResponseShape): HttpErrorResponse {
    return new HttpErrorResponse(response);
  }

  static fromError(
    error: unknown,
    fallbackCode = 'INTERNAL_ERROR',
    fallbackMessage = 'An unexpected error occurred'
  ): HttpErrorResponse {
    if (!HttpErrorResponse.isErrorRecord(error)) {
      return new HttpErrorResponse(fallbackCode, fallbackMessage);
    }

    const code =
      typeof error.code === 'string' && error.code.trim().length > 0
        ? error.code
        : fallbackCode;
    const exposesMessage =
      error.expose === true ||
      error.name === 'ValidationError' ||
      error.name === 'ProductNotFoundError';
    const message =
      exposesMessage &&
      typeof error.message === 'string' &&
      error.message.trim().length > 0
        ? error.message
        : fallbackMessage;

    return new HttpErrorResponse(code, message);
  }

  static isHttpErrorResponse(
    value: unknown
  ): value is HttpErrorResponseShape {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const candidate = value as { error?: unknown };
    if (
      typeof candidate.error !== 'object' ||
      candidate.error === null
    ) {
      return false;
    }

    const body = candidate.error as {
      code?: unknown;
      message?: unknown;
    };

    return (
      typeof body.code === 'string' &&
      typeof body.message === 'string'
    );
  }

  private static isErrorRecord(
    error: unknown
  ): error is {
    code?: unknown;
    message?: unknown;
    name?: unknown;
    expose?: unknown;
  } {
    return typeof error === 'object' && error !== null;
  }
}

export default HttpErrorResponse;

// === ARCHIVO: src/domain/errors/ValidationError.ts ===
export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';
export const DEFAULT_VALIDATION_ERROR_CODE = VALIDATION_ERROR_CODE;

export interface ValidationErrorOptions {
  code?: string;
  message?: string;
  details?: unknown;
  statusCode?: number;
}

interface ResolvedValidationError {
  code: string;
  message: string;
  details?: unknown;
}

/**
 * Error de entrada inválida. El middleware HTTP lo traduce a 400 y conserva
 * el código estable para que el cliente no dependa del texto del mensaje.
 */
export class ValidationError extends Error {
  public readonly code: string;
  public readonly statusCode: number = 400;
  public readonly status: number = 400;
  public readonly httpStatus: number = 400;
  public readonly expose: boolean = true;
  public readonly details?: unknown;

  constructor(message: string, code?: string, details?: unknown);
  constructor(code: string, message: string, details?: unknown);
  constructor(options: ValidationErrorOptions);
  constructor(
    messageOrCodeOrOptions: string | ValidationErrorOptions,
    codeOrMessage?: string,
    details?: unknown
  ) {
    const resolved = ValidationError.resolve(
      messageOrCodeOrOptions,
      codeOrMessage,
      details
    );

    super(resolved.message);

    this.name = 'ValidationError';
    this.code = resolved.code;
    this.details = resolved.details;

    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, new.target);
    }
  }

  static forField(
    field: string,
    message: string,
    code = VALIDATION_ERROR_CODE
  ): ValidationError {
    return new ValidationError(code, message, { field });
  }

  static hasCode(value: unknown, code: string): boolean {
    return value instanceof ValidationError && value.code === code;
  }

  private static resolve(
    messageOrCodeOrOptions: string | ValidationErrorOptions,
    codeOrMessage?: string,
    details?: unknown
  ): ResolvedValidationError {
    if (typeof messageOrCodeOrOptions === 'object') {
      const options = messageOrCodeOrOptions;
      const code = ValidationError.normalizeCode(options.code);

      return {
        code,
        message:
          typeof options.message === 'string' &&
          options.message.trim().length > 0
            ? options.message
            : code,
        details: options.details ?? details
      };
    }

    const first = messageOrCodeOrOptions;

    if (codeOrMessage === undefined) {
      if (ValidationError.looksLikeCode(first)) {
        return { code: first, message: first, details };
      }

      return {
        code: VALIDATION_ERROR_CODE,
        message: first,
        details
      };
    }

    const second = codeOrMessage;
    const firstLooksLikeCode = ValidationError.looksLikeCode(first);
    const secondLooksLikeCode = ValidationError.looksLikeCode(second);

    if (firstLooksLikeCode && !secondLooksLikeCode) {
      return { code: first, message: second, details };
    }

    if (firstLooksLikeCode && secondLooksLikeCode) {
      return { code: first, message: second, details };
    }

    return {
      code: ValidationError.normalizeCode(second),
      message: first,
      details
    };
  }

  private static normalizeCode(code?: string): string {
    if (typeof code !== 'string' || code.trim().length === 0) {
      return VALIDATION_ERROR_CODE;
    }

    return code.trim();
  }

  private static looksLikeCode(value: string): boolean {
    const candidate = value.trim();

    if (
      candidate.length === 0 ||
      candidate.length > 80 ||
      /\s/.test(candidate)
    ) {
      return false;
    }

    return (
      /^[A-Z][A-Z0-9_.:-]*$/.test(candidate) ||
      /^[a-z][a-z0-9]*(?:[_.:-][a-z0-9]+)+$/.test(candidate)
    );
  }
}

export default ValidationError;

// === ARCHIVO: src/domain/errors/ProductNotFoundError.ts ===
export const PRODUCT_NOT_FOUND_ERROR_CODE = 'PRODUCT_NOT_FOUND';
export const PRODUCT_NOT_FOUND = PRODUCT_NOT_FOUND_ERROR_CODE;

export interface ProductNotFoundErrorOptions {
  productId?: string;
  message?: string;
  code?: string;
}

/**
 * Error de dominio para identificadores inexistentes. Su código y estado HTTP
 * se mantienen estables para que el middleware no necesite conocer el repositorio.
 */
export class ProductNotFoundError extends Error {
  public readonly code: string;
  public readonly statusCode: number = 404;
  public readonly status: number = 404;
  public readonly httpStatus: number = 404;
  public readonly expose: boolean = true;
  public readonly productId?: string;

  constructor(productId: string, message?: string);
  constructor(options: ProductNotFoundErrorOptions);
  constructor(
    productIdOrOptions: string | ProductNotFoundErrorOptions,
    message?: string
  ) {
    const resolved = ProductNotFoundError.resolve(
      productIdOrOptions,
      message
    );

    super(resolved.message);

    this.name = 'ProductNotFoundError';
    this.code = resolved.code;
    this.productId = resolved.productId;

    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, new.target);
    }
  }

  static forId(productId: string): ProductNotFoundError {
    return new ProductNotFoundError(productId);
  }

  static forProduct(productId: string): ProductNotFoundError {
    return new ProductNotFoundError(productId);
  }

  private static resolve(
    productIdOrOptions: string | ProductNotFoundErrorOptions,
    message?: string
  ): { productId?: string; message: string; code: string } {
    if (typeof productIdOrOptions === 'object') {
      const productId = ProductNotFoundError.normalizeProductId(
        productIdOrOptions.productId
      );

      return {
        productId,
        message:
          productIdOrOptions.message ??
          ProductNotFoundError.buildMessage(productId),
        code:
          productIdOrOptions.code ?? PRODUCT_NOT_FOUND_ERROR_CODE
      };
    }

    if (message !== undefined) {
      return {
        productId: ProductNotFoundError.normalizeProductId(
          productIdOrOptions
        ),
        message,
        code: PRODUCT_NOT_FOUND_ERROR_CODE
      };
    }

    if (ProductNotFoundError.looksLikeMessage(productIdOrOptions)) {
      return {
        productId: undefined,
        message: productIdOrOptions,
        code: PRODUCT_NOT_FOUND_ERROR_CODE
      };
    }

    const productId = ProductNotFoundError.normalizeProductId(
      productIdOrOptions
    );

    return {
      productId,
      message: ProductNotFoundError.buildMessage(productId),
      code: PRODUCT_NOT_FOUND_ERROR_CODE
    };
  }

  private static buildMessage(productId?: string): string {
    if (productId === undefined) {
      return 'Product not found';
    }

    return `Product with id "${productId}" was not found`;
  }

  private static normalizeProductId(
    productId?: string
  ): string | undefined {
    if (typeof productId !== 'string') {
      return undefined;
    }

    const normalized = productId.trim();
    return normalized.length > 0 ? normalized : undefined;
  }

  private static looksLikeMessage(value: string): boolean {
    const candidate = value.trim();
    return (
      /\s/.test(candidate) ||
      candidate.endsWith('.') ||
      candidate.endsWith('!')
    );
  }
}

export default ProductNotFoundError;

// === ARCHIVO: src/application/catalog/ProductCatalogService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/models/Product';
import { ProductQuery } from '../../domain/models/ProductQuery';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ProductRepository } from '../../domain/ports/ProductRepository';

export class ProductCatalogService {
  constructor(private readonly repository: ProductRepository) {}

  async list(query?: ProductQuery): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async getById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getById');
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/ProductController.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response, Router } from 'express';
import { ProductQuery } from '../../../domain/models/ProductQuery';
import { CatalogService } from '../../../domain/ports/CatalogService';
import { RequestValidator } from '../../../domain/ports/RequestValidator';

type ValidatorFunction = (input: unknown) => unknown;
type ValidatorRecord = Record<string, unknown>;

export class ProductController {
  constructor(
    private readonly catalog: CatalogService,
    private readonly validator: RequestValidator
  ) {}

  registerRoutes(router: Router): void {
    router.get('/products', this.list.bind(this));
    router.get('/products/:id', this.getById.bind(this));
  }

  async list(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): list');
  }

  async getById(req: Request, res: Response, next: NextFunction): Promise<void> {
    throw new Error('TODO(reto): getById');
  }

  private resolveQuery(rawQuery: Record<string, unknown>): ProductQuery {
    throw new Error('TODO(reto): resolveQuery');
  }

  private resolveProductId(rawId: unknown, params: unknown): string {
    throw new Error('TODO(reto): resolveProductId');
  }

  private callValidator(methodNames: string[], input: unknown): unknown {
    throw new Error('TODO(reto): callValidator');
  }
}

// === ARCHIVO: src/infrastructure/persistence/inMemory/InMemoryProductRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../../domain/models/Product';
import { ProductQuery } from '../../../domain/models/ProductQuery';
import { ProductRepository } from '../../../domain/ports/ProductRepository';

export class InMemoryProductRepository implements ProductRepository {
  private readonly products: Product[];

  constructor(seed?: Product[]) {
    const initialProducts =
      seed === undefined ? InMemoryProductRepository.createDefaultSeed() : seed;

    this.products = initialProducts.map((product) =>
      InMemoryProductRepository.copy(product)
    );
  }

  async list(query?: ProductQuery): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  private static copy(product: Product): Product {
    throw new Error('TODO(reto): copy');
  }

  private static createDefaultSeed(): Product[] {
    throw new Error('TODO(reto): createDefaultSeed');
  }
}

// === ARCHIVO: src/application/validation/ProductValidationRules.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../../domain/errors/ValidationError';
import { ProductQuery } from '../../domain/models/ProductQuery';
import { RequestValidator } from '../../domain/ports/RequestValidator';

// Reglas de frontera del catálogo: se ejecutan antes de tocar los casos de uso.
export class ProductValidationRules implements RequestValidator {
  private static readonly PRODUCT_ID_MAX_LENGTH = 64;
  private static readonly CATEGORY_MAX_LENGTH = 64;
  private static readonly ALLOWED_QUERY_PARAMS = ['category', 'limit'];

  validateProductId(raw: unknown): string {
    throw new Error('TODO(reto): validateProductId');
  }

  validateListQuery(raw: unknown): ProductQuery {
    throw new Error('TODO(reto): validateListQuery');
  }

  private toQuerySource(raw: unknown): Record<string, unknown> {
    throw new Error('TODO(reto): toQuerySource');
  }

  private parseCategory(raw: unknown): string | undefined {
    throw new Error('TODO(reto): parseCategory');
  }

  private parseLimit(raw: unknown): number | undefined {
    throw new Error('TODO(reto): parseLimit');
  }

  private invalidProductId(message: string, productId: unknown): ValidationError {
    throw new Error('TODO(reto): invalidProductId');
  }

  private invalidQuery(message: string, details?: unknown): ValidationError {
    throw new Error('TODO(reto): invalidQuery');
  }

  private invalidLimit(limit: unknown): ValidationError {
    throw new Error('TODO(reto): invalidLimit');
  }

  private firstValue(value: unknown): unknown {
    throw new Error('TODO(reto): firstValue');
  }
}

// === ARCHIVO: src/infrastructure/http/middleware/httpErrorHandler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import * as InvalidProductErrorModule from '../../../domain/errors/InvalidProductError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { HttpErrorResponse } from '../../../domain/models/HttpErrorResponse';

// Middleware final de Express: unifica el contrato de error sin filtrar detalles internos.
export function httpErrorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  throw new Error('TODO(reto): httpErrorHandler');
}

function isValidationError(error: unknown): error is ValidationError {
  throw new Error('TODO(reto): isValidationError');
}

function isProductNotFoundError(error: unknown): error is ProductNotFoundError {
  throw new Error('TODO(reto): isProductNotFoundError');
}

function isInvalidProductError(error: unknown): boolean {
  throw new Error('TODO(reto): isInvalidProductError');
}

function safeMessage(error: { message?: unknown }, fallback: string): string {
  throw new Error('TODO(reto): safeMessage');
}

function genericMessage(): string {
  throw new Error('TODO(reto): genericMessage');
}

function respond(res: Response, status: number, code: string, message: string): void {
  throw new Error('TODO(reto): respond');
}

// === ARCHIVO: src/application/presenters/ProductPresenter.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/models/Product';
import { ProductResponse, ProductResponseSource } from '../../domain/models/ProductResponse';
import { InvalidProductError } from '../../domain/errors/InvalidProductError';

// Traduce el modelo de dominio al contrato público REST sin filtrar atributos internos.
export class ProductPresenter {
  toProductResponse(product: Product): ProductResponse {
    throw new Error('TODO(reto): toProductResponse');
  }

  toProductListResponse(products: Product[]): ProductResponse[] {
    throw new Error('TODO(reto): toProductListResponse');
  }

  private requireIdentity(product: Product): string {
    throw new Error('TODO(reto): requireIdentity');
  }

  private resolveCategory(product: Product): string | undefined {
    throw new Error('TODO(reto): resolveCategory');
  }
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { Request, Response, Router } from 'express';
import { Product } from '../domain/models/Product';
import { ProductQuery } from '../domain/models/ProductQuery';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { CatalogService } from '../domain/ports/CatalogService';
import { ProductRepository } from '../domain/ports/ProductRepository';
import { RequestValidator } from '../domain/ports/RequestValidator';
import { ProductCatalogService } from '../application/catalog/ProductCatalogService';
import { ProductController } from '../infrastructure/http/controllers/ProductController';
import { InMemoryProductRepository } from '../infrastructure/persistence/inMemory/InMemoryProductRepository';

function buildProduct(id: string, category = 'books', price = 25, stock = 10): Product {
  return new Product({
    id,
    name: `Producto ${id}`,
    price,
    stock,
    category
  });
}

function buildRequest(
  query: Record<string, unknown> = {},
  params: Record<string, string> = {}
): Request {
  return { query, params } as unknown as Request;
}

function buildResponse(): { status: jest.Mock; json: jest.Mock } {
  const response = {
    status: jest.fn(),
    json: jest.fn()
  };
  response.status.mockReturnValue(response);
  return response;
}

interface ControllerContext {
  controller: ProductController;
  catalog: {
    list: jest.Mock;
    getById: jest.Mock;
  };
  validator: {
    validateProductQuery: jest.Mock;
    validateProductId: jest.Mock;
  };
}

function createControllerContext(): ControllerContext {
  const catalog = {
    list: jest.fn(),
    getById: jest.fn()
  };
  const validator = {
    validateProductQuery: jest.fn(),
    validateProductId: jest.fn()
  };
  const controller = new ProductController(
    catalog as unknown as CatalogService,
    validator as unknown as RequestValidator
  );

  return { controller, catalog, validator };
}

interface RouteDescription {
  path: string;
  methods: Record<string, boolean>;
}

describe('Fase 1 - exposición del catálogo de productos', () => {
  describe('ProductCatalogService', () => {
    it('Lista el catálogo desde el puerto', async () => {
      const products = [
        buildProduct('prod-1', 'books'),
        buildProduct('prod-2', 'games')
      ];
      const repository = {
        list: jest.fn().mockResolvedValue(products),
        findById: jest.fn()
      };
      const service = new ProductCatalogService(
        repository as unknown as ProductRepository
      );
      const query = new ProductQuery({ category: 'books', limit: 2 });

      await expect(service.list(query)).resolves.toBe(products);
      expect(repository.list).toHaveBeenCalledTimes(1);
      expect(repository.list).toHaveBeenCalledWith(query);
    });

    it('Obtiene un producto existente', async () => {
      const product = buildProduct('prod-1');
      const repository = {
        list: jest.fn(),
        findById: jest.fn().mockResolvedValue(product)
      };
      const service = new ProductCatalogService(
        repository as unknown as ProductRepository
      );

      await expect(service.getById('prod-1')).resolves.toBe(product);
      expect(repository.findById).toHaveBeenCalledWith('prod-1');
    });

    it('Rechaza un producto inexistente', async () => {
      const repository = {
        list: jest.fn(),
        findById: jest.fn().mockResolvedValue(null)
      };
      const service = new ProductCatalogService(
        repository as unknown as ProductRepository
      );

      const error = await service.getById('missing').then(
        () => null,
        (reason: unknown) => reason
      );

      expect(error).toBeInstanceOf(ProductNotFoundError);
      expect((error as ProductNotFoundError).productId).toBe('missing');
      expect(repository.findById).toHaveBeenCalledWith('missing');
    });

    it('Propaga una falla del repositorio', async () => {
      const listFailure = new Error('fallo al listar');
      const listRepository = {
        list: jest.fn().mockRejectedValue(listFailure),
        findById: jest.fn()
      };
      const listService = new ProductCatalogService(
        listRepository as unknown as ProductRepository
      );

      await expect(listService.list()).rejects.toBe(listFailure);

      const detailFailure = new Error('fallo al consultar el detalle');
      const detailRepository = {
        list: jest.fn(),
        findById: jest.fn().mockRejectedValue(detailFailure)
      };
      const detailService = new ProductCatalogService(
        detailRepository as unknown as ProductRepository
      );

      await expect(detailService.getById('prod-1')).rejects.toBe(detailFailure);
    });
  });

  describe('ProductController', () => {
    it('Registra las rutas del catálogo', () => {
      const { controller } = createControllerContext();
      const router = Router();

      controller.registerRoutes(router);

      const stack = (router as unknown as {
        stack: Array<{
          route?: {
            path: string;
            methods: Record<string, boolean>;
          };
        }>;
      }).stack;
      const routes: RouteDescription[] = stack.flatMap((layer) =>
        layer.route
          ? [{ path: layer.route.path, methods: layer.route.methods }]
          : []
      );

      expect(routes).toHaveLength(2);
      expect(routes).toEqual(
        expect.arrayContaining([
          { path: '/products', methods: { get: true } },
          { path: '/products/:id', methods: { get: true } }
        ])
      );
    });

    it('Responde el listado con 200', async () => {
      const { controller, catalog, validator } = createControllerContext();
      const products = [
        buildProduct('prod-1', 'books'),
        buildProduct('prod-2', 'books')
      ];
      const query = new ProductQuery({ category: 'books', limit: 2 });
      const request = buildRequest({ category: 'books', limit: '2' });
      const response = buildResponse();
      const next = jest.fn();

      validator.validateProductQuery.mockReturnValue(query);
      catalog.list.mockResolvedValue(products);

      await controller.list(
        request,
        response as unknown as Response,
        next
      );

      expect(validator.validateProductQuery).toHaveBeenCalledWith(request.query);
      expect(catalog.list).toHaveBeenCalledWith(query);
      expect(response.status).toHaveBeenCalledWith(200);
      expect(response.json).toHaveBeenCalledWith(products);
      expect(next).not.toHaveBeenCalled();
    });

    it('Responde el detalle con 200', async () => {
      const { controller, catalog, validator } = createControllerContext();
      const product = buildProduct('prod-1');
      const request = buildRequest({}, { id: 'prod-1' });
      const response = buildResponse();
      const next = jest.fn();

      validator.validateProductId.mockReturnValue('prod-1');
      catalog.getById.mockResolvedValue(product);

      await controller.getById(
        request,
        response as unknown as Response,
        next
      );

      expect(validator.validateProductId).toHaveBeenCalledWith('prod-1');
      expect(catalog.getById).toHaveBeenCalledWith('prod-1');
      expect(response.status).toHaveBeenCalledWith(200);
      expect(response.json).toHaveBeenCalledWith(product);
      expect(next).not.toHaveBeenCalled();
    });

    it('Propaga un fallo del servicio', async () => {
      const { controller, catalog, validator } = createControllerContext();
      const failure = new Error('fallo del caso de uso');
      const request = buildRequest({}, { id: 'prod-1' });
      const response = buildResponse();
      const next = jest.fn();

      validator.validateProductId.mockReturnValue('prod-1');
      catalog.getById.mockRejectedValue(failure);

      await controller.getById(
        request,
        response as unknown as Response,
        next
      );

      expect(next).toHaveBeenCalledTimes(1);
      expect(next).toHaveBeenCalledWith(failure);
      expect(response.status).not.toHaveBeenCalled();
      expect(response.json).not.toHaveBeenCalled();
    });
  });

  describe('InMemoryProductRepository', () => {
    it('Lista la semilla disponible', async () => {
      const seed = [
        buildProduct('prod-1', 'books'),
        buildProduct('prod-2', 'games'),
        buildProduct('prod-3', 'home')
      ];
      const repository = new InMemoryProductRepository(seed);

      const result = await repository.list();

      expect(result.map((product) => product.id)).toEqual([
        'prod-1',
        'prod-2',
        'prod-3'
      ]);
      expect(result).toEqual(seed);
    });

    it('Filtra por categoría y limita resultados', async () => {
      const seed = [
        buildProduct('prod-1', 'books'),
        buildProduct('prod-2', 'games'),
        buildProduct('prod-3', 'books')
      ];
      const repository = new InMemoryProductRepository(seed);
      const query = new ProductQuery({ category: 'books', limit: 1 });

      const result = await repository.list(query);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('prod-1');
      expect(result[0].category).toBe('books');
    });

    it('Encuentra un producto por identificador', async () => {
      const seed = [
        buildProduct('prod-1', 'books'),
        buildProduct('prod-2', 'games')
      ];
      const repository = new InMemoryProductRepository(seed);

      await expect(repository.findById('prod-2')).resolves.toEqual(seed[1]);
    });

    it('Devuelve null para un identificador ausente', async () => {
      const repository = new InMemoryProductRepository([
        buildProduct('prod-1', 'books')
      ]);

      await expect(repository.findById('missing')).resolves.toBeNull();
    });

    it('Representa un catálogo vacío', async () => {
      const repository = new InMemoryProductRepository([]);

      await expect(repository.list()).resolves.toEqual([]);
      await expect(repository.findById('prod-1')).resolves.toBeNull();
    });
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import type { NextFunction, Request, Response } from 'express';
import { ProductValidationRules } from '../application/validation/ProductValidationRules';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import * as InvalidProductErrorModule from '../domain/errors/InvalidProductError';
import { ProductQuery } from '../domain/models/ProductQuery';
import { httpErrorHandler } from '../infrastructure/http/middleware/httpErrorHandler';

interface ResponseState {
  statusCode: number | null;
  body: unknown;
  headersSent: boolean;
}

interface ResponseDouble {
  response: Response;
  state: ResponseState;
  status: jest.Mock;
  json: jest.Mock;
}

function createResponseDouble(headersSent = false): ResponseDouble {
  const state: ResponseState = { statusCode: null, body: undefined, headersSent };
  const response = {
    headersSent,
    status: jest.fn(),
    json: jest.fn(),
  };
  response.status.mockImplementation((statusCode: number) => {
    state.statusCode = statusCode;
    return response;
  });
  response.json.mockImplementation((payload: unknown) => {
    state.body = payload;
    return response;
  });
  return {
    response: response as unknown as Response,
    state,
    status: response.status,
    json: response.json,
  };
}

function captureError(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }
  throw new Error('Expected the action to throw an error');
}

function expectValidationError(error: unknown, code: string): ValidationError {
  expect(error).toBeInstanceOf(ValidationError);
  const validationError = error as ValidationError;
  expect(validationError.code).toBe(code);
  return validationError;
}

function createInvalidProductError(): Error {
  const exported = (InvalidProductErrorModule as unknown as { InvalidProductError?: unknown }).InvalidProductError;
  if (typeof exported === 'function') {
    try {
      const instance = new (exported as new (message?: string) => Error)('Invalid product integrity');
      if (instance instanceof Error) {
        return instance;
      }
    } catch {
      // Se usa una forma estructural para no acoplar la prueba al constructor concreto.
    }
  }
  const fallback = new Error('Invalid product integrity');
  fallback.name = 'InvalidProductError';
  return fallback;
}

describe('ProductValidationRules', () => {
  const rules = new ProductValidationRules();

  it('Acepta un identificador válido', () => {
    expect(rules.validateProductId('prod-123')).toBe('prod-123');
  });

  it('Normaliza una consulta válida', () => {
    const query = rules.validateListQuery({ category: 'tools', limit: '20' });

    expect(query).toBeInstanceOf(ProductQuery);
    expect(query.category).toBe('tools');
    expect(query.limit).toBe(20);
  });

  it('Rechaza un identificador vacío', () => {
    const error = captureError(() => rules.validateProductId('   '));

    expectValidationError(error, 'INVALID_PRODUCT_ID');
  });

  it('Rechaza un límite inválido', () => {
    for (const limit of [0, -1, 2.5, 'abc']) {
      const error = captureError(() => rules.validateListQuery({ limit }));

      expectValidationError(error, 'INVALID_PRODUCT_QUERY');
    }
  });

  it('Rechaza parámetros no soportados', () => {
    const error = captureError(() =>
      rules.validateListQuery({ category: 'tools', unexpected: 'x' })
    );

    const validationError = expectValidationError(error, 'INVALID_PRODUCT_QUERY');
    const evidence = JSON.stringify({
      message: validationError.message,
      details: validationError.details,
    });
    expect(evidence).toContain('unexpected');
  });
});

describe('httpErrorHandler', () => {
  it('Convierte validación inválida en 400', () => {
    const error = ValidationError.withCode('INVALID_PRODUCT_NAME', 'name must not be empty', {
      field: 'name',
    });
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(400);
    const body = double.state.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('INVALID_INPUT');
    expect(body.error.message).toBe('name must not be empty');
    expect(JSON.stringify(body)).not.toContain('at ');
    expect(next).not.toHaveBeenCalled();
  });

  it('Convierte producto ausente en 404', () => {
    const error = ProductNotFoundError.forId('prod-999');
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(404);
    const body = double.state.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('PRODUCT_NOT_FOUND');
    expect(next).not.toHaveBeenCalled();
  });

  it('Oculta un error desconocido', () => {
    const error = new Error('sensitive internal detail');
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(500);
    const body = double.state.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('INTERNAL_ERROR');
    expect(body.error.message).toBe('An unexpected error occurred');
    expect(JSON.stringify(body)).not.toContain('sensitive internal detail');
    expect(JSON.stringify(body)).not.toContain('at ');
    expect(next).not.toHaveBeenCalled();
  });

  it('Trata una falla de integridad como error interno', () => {
    const error = createInvalidProductError();
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(500);
    const body = double.state.body as { error?: { code?: string; message?: string } };
    expect(body.error?.code).toBe('INTERNAL_ERROR');
    expect(body.error?.message).toBe('An unexpected error occurred');
    expect(JSON.stringify(body)).not.toContain('Invalid product integrity');
    expect(JSON.stringify(body)).not.toContain('"price"');
    expect(next).not.toHaveBeenCalled();
  });

  it('Delega cuando la respuesta ya comenzó', () => {
    const error = new Error('connection aborted');
    const double = createResponseDouble(true);
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toBe(error);
    expect(double.status).not.toHaveBeenCalled();
    expect(double.json).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { ProductPresenter } from '../application/presenters/ProductPresenter';
import { Product } from '../domain/models/Product';
import { ProductResponse } from '../domain/models/ProductResponse';
import { InvalidProductError } from '../domain/errors/InvalidProductError';

describe('ProductPresenter', () => {
  let presenter: ProductPresenter;

  beforeEach(() => {
    presenter = new ProductPresenter();
  });

  it('Presenta un producto con su contrato público', () => {
    const product = Object.assign(
      new Product({
        id: 'prod-001',
        name: 'Teclado mecánico',
        price: 250000,
        stock: 12,
        category: 'perifericos',
      }),
      { cost: 140000 },
    );

    const response = presenter.toProductResponse(product);

    expect(response).toBeInstanceOf(ProductResponse);
    expect(response).toMatchObject({
      id: 'prod-001',
      name: 'Teclado mecánico',
      price: 250000,
      stock: 12,
      category: 'perifericos',
    });
    expect(response).not.toHaveProperty('cost');
    expect(Object.keys(response).sort()).toEqual(['category', 'id', 'name', 'price', 'stock']);
  });

  it('Presenta el listado conservando el orden', () => {
    const products = [
      new Product({ id: 'p-2', name: 'Mouse', price: 80, stock: 4, category: 'perifericos' }),
      new Product({ id: 'p-1', name: 'Monitor', price: 900, stock: 2, category: 'pantallas' }),
      new Product({ id: 'p-3', name: 'Cable HDMI', price: 15, stock: 30, category: 'accesorios' }),
    ];

    const responses = presenter.toProductListResponse(products);

    expect(responses).toHaveLength(3);
    expect(responses.map((response) => response.id)).toEqual(['p-2', 'p-1', 'p-3']);
    expect(responses.map((response) => response.name)).toEqual(['Mouse', 'Monitor', 'Cable HDMI']);
    expect(responses.every((response) => response instanceof ProductResponse)).toBe(true);
  });

  it('Presenta un catálogo vacío', () => {
    expect(() => presenter.toProductListResponse([])).not.toThrow();
    expect(presenter.toProductListResponse([])).toEqual([]);
  });

  it('Rechaza un producto sin identidad', () => {
    const withoutId = {
      name: 'Producto anónimo',
      price: 10,
      stock: 1,
      category: 'accesorios',
    } as unknown as Product;
    const withEmptyId = {
      id: '   ',
      name: 'Producto sin identidad',
      price: 10,
      stock: 1,
      category: 'accesorios',
    } as unknown as Product;

    expect(() => presenter.toProductResponse(withoutId)).toThrow(InvalidProductError);
    expect(() => presenter.toProductResponse(withEmptyId)).toThrow(InvalidProductError);

    let partial: ProductResponse | undefined;
    try {
      partial = presenter.toProductResponse(withoutId);
    } catch (error) {
      expect(error).toBeInstanceOf(InvalidProductError);
    }
    expect(partial).toBeUndefined();
  });

  it('Omite opcionales ausentes sin inventar valores', () => {
    const product = new Product({
      id: 'p-9',
      name: 'Auriculares',
      price: 120,
      stock: 7,
      category: 'audio',
    });

    const response = presenter.toProductResponse(product);

    expect(response).not.toHaveProperty('description');
    expect('description' in response).toBe(false);
    expect(response).toMatchObject({
      id: 'p-9',
      name: 'Auriculares',
      price: 120,
      stock: 7,
      category: 'audio',
    });
  });
});

// === ARCHIVO: src/domain/errors/InvalidProductError.ts ===
export const INVALID_PRODUCT_ERROR_CODE = 'INVALID_PRODUCT';

export interface InvalidProductErrorOptions {
  message?: string;
  code?: string;
  details?: unknown;
  productId?: string;
}

export interface InvalidProductFailure {
  reason: string;
  productId?: string;
  field?: string;
}

/**
 * Error de integridad del catalogo: representa un producto que no puede
 * exponerse con seguridad a traves del contrato publico (por ejemplo, sin
 * identidad suficiente). No es un error de entrada del cliente, por eso se
 * mapea a 500 en la frontera HTTP y nunca expone su mensaje interno.
 */
export class InvalidProductError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly status: number;
  public readonly httpStatus: number;
  public readonly expose: boolean;
  public readonly details?: unknown;
  public readonly productId?: string;

  constructor(message: string, code?: string, details?: unknown);
  constructor(options: InvalidProductErrorOptions);
  constructor(messageOrOptions: string | InvalidProductErrorOptions, code?: string, details?: unknown);
  constructor(
    messageOrOptions: string | InvalidProductErrorOptions,
    code?: string,
    details?: unknown,
  ) {
    const resolved = InvalidProductError.resolve(messageOrOptions, code, details);
    super(resolved.message);
    this.name = 'InvalidProductError';
    Object.setPrototypeOf(this, new.target.prototype);

    this.code = resolved.code;
    this.details = resolved.details;
    this.productId = resolved.productId;
    this.statusCode = 500;
    this.status = 500;
    this.httpStatus = 500;
    this.expose = false;
  }

  static forReason(reason: string, context?: Omit<InvalidProductErrorOptions, 'message'>): InvalidProductError {
    const productId = InvalidProductError.normalizeProductId(context?.productId);
    const message = productId
      ? `Invalid product "${productId}": ${reason}`
      : `Invalid product: ${reason}`;
    return new InvalidProductError({
      message,
      code: context?.code,
      details: context?.details ?? { reason, productId },
      productId,
    });
  }

  static forProduct(productId: string, reason: string): InvalidProductError {
    return InvalidProductError.forReason(reason, { productId });
  }

  private static resolve(
    messageOrOptions: string | InvalidProductErrorOptions,
    code?: string,
    details?: unknown,
  ): Required<Pick<InvalidProductErrorOptions, 'message' | 'code'>> &
    Pick<InvalidProductErrorOptions, 'details' | 'productId'> {
    if (typeof messageOrOptions === 'string') {
      return {
        message: messageOrOptions.trim().length > 0 ? messageOrOptions : 'Invalid product state',
        code: InvalidProductError.normalizeCode(code),
        details,
      };
    }
    return {
      message:
        messageOrOptions.message && messageOrOptions.message.trim().length > 0
          ? messageOrOptions.message
          : 'Invalid product state',
      code: InvalidProductError.normalizeCode(messageOrOptions.code),
      details: messageOrOptions.details,
      productId: InvalidProductError.normalizeProductId(messageOrOptions.productId),
    };
  }

  private static normalizeCode(code?: string): string {
    const candidate = typeof code === 'string' ? code.trim() : '';
    return candidate.length > 0 ? candidate : INVALID_PRODUCT_ERROR_CODE;
  }

  private static normalizeProductId(productId?: string): string | undefined {
    if (typeof productId !== 'string') {
      return undefined;
    }
    const trimmed = productId.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
}

// === ARCHIVO: src/domain/ports/ProductRepository.ts ===
import { Product } from '../models/Product';
import { ProductQuery } from '../models/ProductQuery';

/**
 * Puerto de lectura del catalogo definido por el dominio.
 *
 * Los casos de uso dependen de esta abstraccion, nunca de un adaptador
 * concreto. Un adaptador que no encuentra un producto devuelve null; la
 * traduccion de esa ausencia a ProductNotFoundError pertenece a la capa de
 * aplicacion.
 */
export interface ProductRepository {
  /**
   * Lista los productos disponibles aplicando los filtros de la consulta.
   * La ausencia de consulta equivale a listar el catalogo completo en el
   * orden que garantice el adaptador.
   */
  list(query?: ProductQuery): Promise<Product[]>;

  /**
   * Busca un producto por su identificador exacto.
   * Devuelve null cuando no existe; no lanza errores de negocio.
   */
  findById(id: string): Promise<Product | null>;
}

// === ARCHIVO: src/domain/ports/ProductWriteRepository.ts ===
import { Product } from '../models/Product';

/**
 * Puerto de escritura del catalogo. Complementa a ProductRepository con las
 * operaciones de modificacion y con las consultas de integridad que el
 * servicio de comandos necesita antes de persistir (unicidad de nombre).
 *
 * El dominio define el contrato; el adaptador concreto decide como almacenar
 * y nunca expone su almacenamiento interno al nucleo.
 */
export interface ProductWriteRepository {
  /**
   * Persiste un producto nuevo. El adaptador debe conservar la identidad del
   * agregado tal como la entrega el dominio.
   */
  create(product: Product): Promise<void>;

  /**
   * Reemplaza el estado persistido de un producto existente identificado por
   * su id. No crea productos nuevos: la ausencia se resuelve en aplicacion.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina un producto por identificador. La operacion es silenciosa cuando
   * el producto ya no existe.
   */
  delete(id: string): Promise<void>;

  /**
   * Verifica existencia por identificador para que la aplicacion decida entre
   * crear, actualizar o reportar ProductNotFoundError.
   */
  existsById(id: string): Promise<boolean>;

  /**
   * Verifica si un nombre ya esta ocupado. Cuando se informa excludeId, el
   * propio producto queda fuera de la comparacion, lo que permite actualizar
   * sin colisionar consigo mismo.
   */
  existsByName(name: string, excludeId?: string): Promise<boolean>;
}

// === ARCHIVO: src/domain/ports/CatalogService.ts ===
import { Product } from '../models/Product';
import { ProductQuery } from '../models/ProductQuery';

/**
 * Puerto de casos de uso de consulta del catálogo.
 * La capa de infraestructura lo consume sin depender de la implementación concreta.
 */
export interface CatalogService {
  list(query?: ProductQuery): Promise<Product[]>;
  getById(id: string): Promise<Product>;
}

// === ARCHIVO: src/domain/ports/RequestValidator.ts ===
import { ProductQuery } from '../models/ProductQuery';

/**
 * Puerto de validación de parámetros HTTP del catálogo.
 * Recibe valores crudos de la petición y devuelve datos normalizados o lanza ValidationError.
 */
export interface RequestValidator {
  validateProductId(raw: unknown): string;
  validateListQuery(raw: unknown): ProductQuery;
}

// === ARCHIVO: src/application/catalog/ProductCommandService.ts ===
import { randomUUID } from 'crypto';

import { InvalidProductError } from '../../domain/errors/InvalidProductError';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { Product } from '../../domain/models/Product';
import type { ProductAttributes, ProductChanges } from '../../domain/models/Product';
import { ProductWriteRepository } from '../../domain/ports/ProductWriteRepository';

export interface CreateProductInput {
  name: string;
  price: number;
  stock?: number;
  category?: string;
}

export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

type FindOne = (value: string) => Promise<Product | null>;
type ExistsByName = (name: string, excludeId?: string) => Promise<boolean>;
type Persist = (product: Product) => Promise<unknown>;
type Remove = (id: string) => Promise<unknown>;

/**
 * Casos de uso de escritura del catalogo.
 *
 * El servicio no conoce Express ni el adaptador concreto: depende unicamente del
 * puerto ProductWriteRepository. Aqui se garantizan las dos reglas de negocio
 * que no pueden delegarse en el transporte: nombre unico y precio no negativo.
 */
export class ProductCommandService {
  constructor(private readonly repository: ProductWriteRepository) {
    if (!repository) {
      throw new Error('ProductCommandService requires a ProductWriteRepository');
    }
  }

  async create(input: CreateProductInput): Promise<Product> {
    const name = this.requireName(input?.name);
    const price = this.requirePrice(input?.price);
    const stock = this.normalizeStock(input?.stock);
    const category = this.normalizeCategory(input?.category);

    await this.ensureNameIsAvailable(name);

    const product = this.buildProduct({
      id: randomUUID(),
      name,
      price,
      stock,
      category
    });

    await this.persistNew(product);
    return product;
  }

  async update(id: string, changes: UpdateProductInput): Promise<Product> {
    const productId = this.requireProductId(id);
    const current = await this.lookupById(productId);

    if (current === null) {
      throw ProductNotFoundError.forId(productId);
    }
    if (current === undefined) {
      throw new Error('The product write port does not expose reads required to update a product');
    }

    const nextChanges: ProductChanges = {};

    if (changes?.name !== undefined) {
      nextChanges.name = this.requireName(changes.name);
      await this.ensureNameIsAvailable(nextChanges.name, productId);
    }
    if (changes?.price !== undefined) {
      nextChanges.price = this.requirePrice(changes.price);
    }
    if (changes?.stock !== undefined) {
      nextChanges.stock = this.requireStock(changes.stock);
    }
    if (changes?.category !== undefined) {
      nextChanges.category = this.normalizeCategory(changes.category);
    }

    const updated = this.applyChanges(current, nextChanges);
    await this.persistChanges(updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    const productId = this.requireProductId(id);
    const current = await this.lookupById(productId);

    if (current === null) {
      throw ProductNotFoundError.forId(productId);
    }

    await this.removeById(productId);
  }

  async createProduct(input: CreateProductInput): Promise<Product> {
    return this.create(input);
  }

  async updateProduct(id: string, changes: UpdateProductInput): Promise<Product> {
    return this.update(id, changes);
  }

  async deleteProduct(id: string): Promise<void> {
    return this.delete(id);
  }

  async remove(id: string): Promise<void> {
    return this.delete(id);
  }

  private requireProductId(raw: unknown): string {
    if (typeof raw !== 'string' || raw.trim().length === 0) {
      throw ValidationError.withCode('INVALID_PRODUCT_ID', 'A non-empty product id is required', {
        field: 'id'
      });
    }
    return raw.trim();
  }

  private requireName(raw: unknown): string {
    if (typeof raw !== 'string' || raw.trim().length === 0 || !Product.isValidName(raw.trim())) {
      throw ValidationError.withCode('INVALID_PRODUCT_NAME', 'Product name is required', {
        field: 'name'
      });
    }
    return raw.trim();
  }

  private requirePrice(raw: unknown): number {
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || !Product.isValidPrice(raw)) {
      throw ValidationError.withCode(
        'INVALID_PRODUCT_PRICE',
        'Product price must be a non-negative number',
        { field: 'price' }
      );
    }
    return raw;
  }

  private normalizeStock(raw: unknown): number {
    if (raw === undefined || raw === null) {
      return 0;
    }
    return this.requireStock(raw);
  }

  private requireStock(raw: unknown): number {
    if (typeof raw !== 'number' || !Number.isInteger(raw) || raw < 0) {
      throw ValidationError.withCode(
        'INVALID_PRODUCT_STOCK',
        'Product stock must be a non-negative integer',
        { field: 'stock' }
      );
    }
    return raw;
  }

  private normalizeCategory(raw: unknown): string | undefined {
    if (raw === undefined || raw === null) {
      return undefined;
    }
    if (typeof raw !== 'string') {
      throw ValidationError.withCode('INVALID_PRODUCT_CATEGORY', 'Product category must be a string', {
        field: 'category'
      });
    }
    const category = raw.trim();
    return category.length === 0 ? undefined : category;
  }

  private buildProduct(attributes: ProductAttributes): Product {
    try {
      const product = Product.create(attributes);
      product.validate();
      return product;
    } catch (error) {
      if (error instanceof InvalidProductError) {
        throw error;
      }
      const message = error instanceof Error ? error.message : 'Invalid product';
      throw new InvalidProductError(message);
    }
  }

  private applyChanges(current: Product, changes: ProductChanges): Product {
    try {
      const updated = current.withChanges(changes);
      updated.validate();
      return updated;
    } catch (error) {
      if (error instanceof InvalidProductError) {
        throw error;
      }
      const message = error instanceof Error ? error.message : 'Invalid product';
      throw new InvalidProductError(message);
    }
  }

  private async ensureNameIsAvailable(name: string, excludeId?: string): Promise<void> {
    const exists = this.resolve<ExistsByName>(['existsByName', 'nameExists']);
    if (exists) {
      const taken = await exists(name, excludeId);
      if (taken) {
        throw this.duplicateName(name);
      }
      return;
    }

    const finder = this.resolve<FindOne>(['findByName', 'getByName', 'findByProductName']);
    if (!finder) {
      return;
    }

    const found = await finder(name);
    if (found && found.id !== excludeId) {
      throw this.duplicateName(name);
    }
  }

  private duplicateName(name: string): ValidationError {
    return ValidationError.withCode(
      'PRODUCT_NAME_ALREADY_EXISTS',
      `A product named "${name}" already exists`,
      { field: 'name' }
    );
  }

  private async lookupById(id: string): Promise<Product | null | undefined> {
    const finder = this.resolve<FindOne>(['findById', 'getById']);
    if (!finder) {
      return undefined;
    }
    const product = await finder(id);
    return product ?? null;
  }

  private async persistNew(product: Product): Promise<void> {
    const writer = this.resolve<Persist>(['save', 'create', 'insert', 'add', 'persist']);
    if (!writer) {
      throw new Error('The product write port does not expose a create operation');
    }
    await writer(product);
  }

  private async persistChanges(product: Product): Promise<void> {
    const writer = this.resolve<Persist>(['update', 'save', 'replace']);
    if (!writer) {
      throw new Error('The product write port does not expose an update operation');
    }
    await writer(product);
  }

  private async removeById(id: string): Promise<void> {
    const remover = this.resolve<Remove>(['delete', 'remove', 'deleteById']);
    if (!remover) {
      throw new Error('The product write port does not expose a delete operation');
    }
    await remover(id);
  }

  private resolve<T>(methodNames: string[]): T | undefined {
    const port = this.repository as unknown as Record<string, unknown>;

    for (const methodName of methodNames) {
      const candidate = port[methodName];
      if (typeof candidate === 'function') {
        return (candidate as (...args: unknown[]) => unknown).bind(this.repository) as unknown as T;
      }
    }
    return undefined;
  }
}

// === ARCHIVO: src/infrastructure/http/controllers/ProductCommandController.ts ===
import { NextFunction, Request, Response } from 'express';
import {
  Product,
  ProductAttributes,
  ProductSnapshot,
} from '../../../domain/models/Product';
import type { RequestValidator } from '../../../domain/ports/RequestValidator';
import { ProductCommandService } from '../../../application/catalog/ProductCommandService';
import { ProductPresenter } from '../../../application/presenters/ProductPresenter';
import { validateProductPayload } from '../validation/validateProductPayload';

type PayloadValidationMode = 'create' | 'update';
type PayloadValidator = (
  payload: unknown,
  mode?: PayloadValidationMode,
) => unknown | Promise<unknown>;
type CommandMethod = (...args: unknown[]) => unknown;

interface CommandHttpResponse {
  status: number;
  body?: unknown;
}

const payloadValidator = validateProductPayload as unknown as PayloadValidator;

/**
 * Adaptador HTTP de comandos del catalogo: valida la forma de la peticion,
 * delega el identificador en el validador de la capa de aplicacion, invoca el
 * servicio de comandos y traduce el resultado a una respuesta HTTP.
 */
export class ProductCommandController {
  constructor(
    private readonly commandService: ProductCommandService,
    private readonly validator: RequestValidator,
    private readonly presenter: ProductPresenter = new ProductPresenter(),
  ) {}

  async create(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.handle(res, next, async () => {
      const payload = await payloadValidator(req.body, 'create');
      const result = await this.invokeCommand<unknown>(
        ['create', 'createProduct', 'register', 'add'],
        [payload],
      );

      return {
        status: 201,
        body: this.presenter.toProductResponse(this.toProduct(result)),
      };
    });
  }

  async createProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.create(req, res, next);
  }

  async store(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.create(req, res, next);
  }

  async update(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.handle(res, next, async () => {
      const productId = this.validator.validateProductId(req.params.id);
      const payload = await payloadValidator(req.body, 'update');
      const result = await this.invokeCommand<unknown>(
        ['update', 'updateProduct', 'edit'],
        [productId, payload],
      );

      return {
        status: 200,
        body: this.presenter.toProductResponse(this.toProduct(result)),
      };
    });
  }

  async updateProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.update(req, res, next);
  }

  async delete(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.handle(res, next, async () => {
      const productId = this.validator.validateProductId(req.params.id);
      await this.invokeCommand<unknown>(
        ['remove', 'delete', 'deleteProduct', 'removeProduct', 'destroy'],
        [productId],
      );

      return { status: 204 };
    });
  }

  async remove(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.delete(req, res, next);
  }

  async deleteProduct(req: Request, res: Response, next: NextFunction): Promise<void> {
    await this.delete(req, res, next);
  }

  private async handle(
    res: Response,
    next: NextFunction,
    action: () => Promise<CommandHttpResponse>,
  ): Promise<void> {
    try {
      const result = await action();

      if (result.body === undefined) {
        res.status(result.status).send();
        return;
      }

      res.status(result.status).json(result.body);
    } catch (error) {
      next(error);
    }
  }

  private async invokeCommand<T>(methodNames: string[], args: unknown[]): Promise<T> {
    const service = this.commandService as unknown as Record<string, unknown>;

    for (const methodName of methodNames) {
      const candidate = service[methodName];

      if (typeof candidate === 'function') {
        return (await (candidate as CommandMethod).apply(this.commandService, args)) as T;
      }
    }

    throw new Error(
      `ProductCommandService does not expose any of: ${methodNames.join(', ')}`,
    );
  }

  private toProduct(result: unknown): Product {
    if (result instanceof Product) {
      return result;
    }

    if (result !== null && typeof result === 'object') {
      const candidate = result as {
        product?: unknown;
        toSnapshot?: () => ProductSnapshot;
        toPrimitives?: () => ProductSnapshot;
      };

      if (candidate.product !== undefined) {
        return this.toProduct(candidate.product);
      }

      if (typeof candidate.toSnapshot === 'function') {
        return Product.fromSnapshot(candidate.toSnapshot());
      }

      if (typeof candidate.toPrimitives === 'function') {
        return Product.fromPrimitives(candidate.toPrimitives());
      }

      if (this.looksLikeProduct(result)) {
        return Product.fromPrimitives(result as ProductAttributes);
      }
    }

    throw new Error('ProductCommandService returned an invalid product representation.');
  }

  private looksLikeProduct(value: object): boolean {
    const candidate = value as Record<string, unknown>;

    return (
      typeof candidate.id === 'string' &&
      typeof candidate.name === 'string' &&
      typeof candidate.price === 'number' &&
      typeof candidate.stock === 'number'
    );
  }
}

// === ARCHIVO: src/infrastructure/http/validation/validateProductPayload.ts ===
import { z } from 'zod';
import type { NextFunction, Request, Response } from 'express';
import { ValidationError } from '../../../domain/errors/ValidationError';

const productFields = {
  name: z.string().trim().min(1),
  price: z.number().finite().nonnegative(),
  stock: z.number().int().nonnegative(),
  category: z.string().trim().max(80).optional(),
};

// El contrato de entrada se mantiene estricto para detectar propiedades no soportadas
// antes de que el cuerpo llegue a los casos de uso.
export const productPayloadSchema = z.object(productFields).strict();
export const createProductPayloadSchema = productPayloadSchema;
export const productSchema = productPayloadSchema;

// Las actualizaciones admiten cambios parciales, pero exigen al menos un campo útil.
export const updateProductPayloadSchema = z
  .object(productFields)
  .partial()
  .strict()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: 'At least one product field must be provided',
  });

export type ProductPayload = z.infer<typeof productPayloadSchema>;
export type CreateProductPayload = ProductPayload;
export type ProductUpdatePayload = z.infer<typeof updateProductPayloadSchema>;
export type UpdateProductPayload = ProductUpdatePayload;

function toValidationError(error: z.ZodError): ValidationError {
  const issues = error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.map((segment) => String(segment)).join('.') : 'body',
    code: issue.code,
    message: issue.message,
  }));

  return ValidationError.withCode(
    'VALIDATION_ERROR',
    'El cuerpo del producto no cumple el contrato esperado.',
    { issues },
  );
}

function parseProductPayload(payload: unknown): ProductPayload {
  const result = productPayloadSchema.safeParse(payload);

  if (!result.success) {
    throw toValidationError(result.error);
  }

  return result.data;
}

function parseProductUpdatePayload(payload: unknown): ProductUpdatePayload {
  const result = updateProductPayloadSchema.safeParse(payload);

  if (!result.success) {
    throw toValidationError(result.error);
  }

  return result.data;
}

function runAsMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
  parser: (payload: unknown) => ProductPayload | ProductUpdatePayload,
): void {
  try {
    const validatedPayload = parser(request.body);
    request.body = validatedPayload;
    response.locals.validatedProductPayload = validatedPayload;
    next();
  } catch (error) {
    next(error);
  }
}

// La misma función puede consumirse como validador puro o como middleware de Express.
// En el primer caso devuelve el payload tipado; en el segundo lo deja normalizado en req.body.
export function validateProductPayload(payload: unknown): ProductPayload;
export function validateProductPayload(req: Request, res: Response, next: NextFunction): void;
export function validateProductPayload(
  payloadOrRequest: unknown,
  response?: Response,
  next?: NextFunction,
): ProductPayload | void {
  if (response !== undefined && next !== undefined) {
    runAsMiddleware(payloadOrRequest as Request, response, next, parseProductPayload);
    return;
  }

  return parseProductPayload(payloadOrRequest);
}

export function validateProductUpdatePayload(payload: unknown): ProductUpdatePayload;
export function validateProductUpdatePayload(req: Request, res: Response, next: NextFunction): void;
export function validateProductUpdatePayload(
  payloadOrRequest: unknown,
  response?: Response,
  next?: NextFunction,
): ProductUpdatePayload | void {
  if (response !== undefined && next !== undefined) {
    runAsMiddleware(payloadOrRequest as Request, response, next, parseProductUpdatePayload);
    return;
  }

  return parseProductUpdatePayload(payloadOrRequest);
}

export const validateCreateProductPayload = validateProductPayload;

export class ProductPayloadValidator {
  validate(payload: unknown): ProductPayload {
    return validateProductPayload(payload);
  }

  validateCreate(payload: unknown): ProductPayload {
    return validateProductPayload(payload);
  }

  validateUpdate(payload: unknown): ProductUpdatePayload {
    return validateProductUpdatePayload(payload);
  }
}

export const productPayloadValidator = new ProductPayloadValidator();

export default validateProductPayload;

// === ARCHIVO: src/infrastructure/http/routes/productRoutes.ts ===
import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';

export type ProductRoutesController = Pick<ProductController, 'registerRoutes'>;

// El router se construye desde la raíz de composición: esta capa HTTP no conoce
// el servicio de aplicación ni el adaptador de persistencia concretos.
export function createProductRoutes(controller: ProductRoutesController): Router {
  if (!controller || typeof controller.registerRoutes !== 'function') {
    throw new TypeError('ProductRoutes requires a controller able to register its routes');
  }

  const router = Router();
  controller.registerRoutes(router);
  return router;
}

export const buildProductRoutes = createProductRoutes;
export const productRoutes = createProductRoutes;

export default createProductRoutes;

// === ARCHIVO: src/infrastructure/http/routes/productCommandRoutes.ts ===
import { Router } from 'express';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ProductCommandController } from '../controllers/ProductCommandController';

export const PRODUCT_COMMAND_ROUTES = {
  collection: '/products',
  item: '/products/:id',
} as const;

type CommandHandler = (req: Request, res: Response, next: NextFunction) => unknown;
type ControllerSurface = Record<string, unknown>;

const CREATE_METHODS = ['create', 'createProduct', 'registerProduct', 'store'] as const;
const UPDATE_METHODS = ['update', 'updateProduct', 'replace', 'edit'] as const;
const DELETE_METHODS = ['remove', 'delete', 'deleteProduct', 'destroy'] as const;

// El router declara los tres comandos de escritura del catalogo. Si el controlador
// expone registerRoutes se delega en el para conservar su propio contrato de rutas;
// en caso contrario se resuelven sus handlers publicos sin acoplar el router a un
// nombre de metodo concreto.
export function createProductCommandRouter(commandController: ProductCommandController): Router {
  const router = Router();
  const surface = commandController as unknown as ControllerSurface;
  const registerRoutes = surface.registerRoutes;

  if (typeof registerRoutes === 'function') {
    (registerRoutes as (router: Router) => void).call(commandController, router);
    return router;
  }

  router.post(
    PRODUCT_COMMAND_ROUTES.collection,
    resolveCommandHandler(surface, CREATE_METHODS, 'creación'),
  );
  router.put(
    PRODUCT_COMMAND_ROUTES.item,
    resolveCommandHandler(surface, UPDATE_METHODS, 'actualización'),
  );
  router.delete(
    PRODUCT_COMMAND_ROUTES.item,
    resolveCommandHandler(surface, DELETE_METHODS, 'eliminación'),
  );

  return router;
}

function resolveCommandHandler(
  surface: ControllerSurface,
  candidates: readonly string[],
  operation: string,
): RequestHandler {
  const handler = candidates
    .map((name) => surface[name])
    .find((candidate): candidate is CommandHandler => typeof candidate === 'function');

  if (!handler) {
    return (_req, res) => {
      res.status(501).json({
        error: {
          code: 'COMMAND_HANDLER_NOT_AVAILABLE',
          message: `La operación de ${operation} no está disponible en el controlador.`,
        },
      });
    };
  }

  return (req, res, next) => {
    try {
      const result = handler.call(surface, req, res, next);
      if (result instanceof Promise) {
        result.catch(next);
      }
    } catch (error) {
      next(error);
    }
  };
}

export const buildProductCommandRouter = createProductCommandRouter;
export default createProductCommandRouter;

// === ARCHIVO: src/composition/dependencies.ts ===
import type { CatalogService } from '../domain/ports/CatalogService';
import type { ProductRepository } from '../domain/ports/ProductRepository';
import type { ProductWriteRepository } from '../domain/ports/ProductWriteRepository';
import type { RequestValidator } from '../domain/ports/RequestValidator';
import { ProductCatalogService } from '../application/catalog/ProductCatalogService';
import { ProductCommandService } from '../application/catalog/ProductCommandService';
import { ProductPresenter } from '../application/presenters/ProductPresenter';
import { ProductValidationRules } from '../application/validation/ProductValidationRules';
import { ProductCommandController } from '../infrastructure/http/controllers/ProductCommandController';
import { ProductController } from '../infrastructure/http/controllers/ProductController';
import { InMemoryProductRepository } from '../infrastructure/persistence/inMemory/InMemoryProductRepository';

export interface AppDependencies {
  readonly productRepository: InMemoryProductRepository;
  readonly productWriteRepository: ProductWriteRepository;
  readonly productCatalogService: ProductCatalogService;
  readonly catalogService: CatalogService;
  readonly productCommandService: ProductCommandService;
  readonly commandService: ProductCommandService;
  readonly productValidationRules: ProductValidationRules;
  readonly requestValidator: RequestValidator;
  readonly productPresenter: ProductPresenter;
  readonly presenter: ProductPresenter;
  readonly productController: ProductController;
  readonly productCommandController: ProductCommandController;
}

export interface DependencyOverrides {
  productRepository?: InMemoryProductRepository;
}

type ProductCommandServiceConstructor = new (
  writeRepository: ProductWriteRepository,
  readRepository: ProductRepository,
) => ProductCommandService;

type ProductCommandControllerConstructor = new (
  commandService: ProductCommandService,
  validator: RequestValidator,
  presenter: ProductPresenter,
) => ProductCommandController;

// Raiz de composicion: esta funcion solo instancia y conecta. Cada pieza se
// consume desde su archivo dueno; aqui no se reimplementa ninguna regla.
// Una unica instancia del repositorio en memoria se comparte entre consultas
// y comandos, sin estado global.
export function buildDependencies(overrides: DependencyOverrides = {}): AppDependencies {
  const productRepository = overrides.productRepository ?? new InMemoryProductRepository();
  const productWriteRepository = productRepository as unknown as ProductWriteRepository;

  const productCatalogService = new ProductCatalogService(productRepository);
  const productCommandService = createCommandService(productWriteRepository, productRepository);
  const productValidationRules = new ProductValidationRules();
  const productPresenter = new ProductPresenter();

  const productController = new ProductController(productCatalogService, productValidationRules);
  const productCommandController = createCommandController(
    productCommandService,
    productValidationRules,
    productPresenter,
  );

  return {
    productRepository,
    productWriteRepository,
    productCatalogService,
    catalogService: productCatalogService,
    productCommandService,
    commandService: productCommandService,
    productValidationRules,
    requestValidator: productValidationRules,
    productPresenter,
    presenter: productPresenter,
    productController,
    productCommandController,
  };
}

function createCommandService(
  writeRepository: ProductWriteRepository,
  readRepository: ProductRepository,
): ProductCommandService {
  const CommandService = ProductCommandService as unknown as ProductCommandServiceConstructor;
  return new CommandService(writeRepository, readRepository);
}

function createCommandController(
  commandService: ProductCommandService,
  validator: RequestValidator,
  presenter: ProductPresenter,
): ProductCommandController {
  const CommandController = ProductCommandController as unknown as ProductCommandControllerConstructor;
  return new CommandController(commandService, validator, presenter);
}

export const buildAppDependencies = buildDependencies;
export default buildDependencies;

// === ARCHIVO: src/app.ts ===
import express, { type Express, type RequestHandler, type Router } from 'express';
import { buildDependencies, type AppDependencies } from './composition/dependencies';
import { httpErrorHandler } from './infrastructure/http/middleware/httpErrorHandler';
import { createProductCommandRouter } from './infrastructure/http/routes/productCommandRoutes';
import { createProductRoutes as createProductRouter } from './infrastructure/http/routes/productRoutes';

const JSON_BODY_LIMIT = '1mb';
const SERVICE_NAME = 'product-catalog-api';

// El montaje diferido evita ejecutar controladores de la superficie de práctica
// durante el arranque. Los routers se construyen en la primera petición que los necesita.
function createLazyRouter(factory: () => Router): RequestHandler {
  let router: Router | undefined;

  return (req, res, next) => {
    try {
      const activeRouter = router ?? factory();
      router = activeRouter;
      activeRouter(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}

export function createApp(dependencies: AppDependencies = buildDependencies()): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: JSON_BODY_LIMIT }));
  app.use(express.urlencoded({ extended: false, limit: JSON_BODY_LIMIT }));
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: SERVICE_NAME,
    });
  });

  app.use(
    createLazyRouter(() => createProductRouter(dependencies.productController)),
  );
  app.use(
    createLazyRouter(() =>
      createProductCommandRouter(dependencies.productCommandController),
    ),
  );

  app.use((req, res) => {
    res.status(404).json({
      error: {
        code: 'ROUTE_NOT_FOUND',
        message: `Cannot ${req.method} ${req.originalUrl}`,
      },
    });
  });

  app.use(httpErrorHandler);

  return app;
}

export default createApp;

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';
import { startServer } from './server';

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[server] ${signal} received. Closing HTTP server...`);

    server.close((error) => {
      if (error) {
        console.error(`[server] Error while closing HTTP server: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed.');
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export function main(): Server {
  return startServer();
}

if (require.main === module) {
  try {
    const server = main();
    registerGracefulShutdown(server);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[server] Unable to start HTTP server: ${message}`);
    process.exitCode = 1;
  }
}

// === ARCHIVO: src/server.ts ===
import type { Server } from 'node:http';
import { createApp } from './app';

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '0.0.0.0';
const SERVICE_NAME = 'product-catalog-api';

// La configuración local tiene valores por defecto para que una variable ausente
// o inválida no impida que el proceso quede escuchando peticiones HTTP.
export function resolvePort(rawValue: string | undefined = process.env.PORT): number {
  const normalized = rawValue?.trim();

  if (!normalized) {
    return DEFAULT_PORT;
  }

  if (!/^\d+$/.test(normalized)) {
    console.warn(`[server] Invalid PORT value "${rawValue}". Using ${DEFAULT_PORT}.`);
    return DEFAULT_PORT;
  }

  const port = Number(normalized);

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    console.warn(`[server] PORT out of range "${rawValue}". Using ${DEFAULT_PORT}.`);
    return DEFAULT_PORT;
  }

  return port;
}

export function resolveHost(rawValue: string | undefined = process.env.HOST): string {
  const host = rawValue?.trim();
  return host && host.length > 0 ? host : DEFAULT_HOST;
}

export function startServer(
  port: number = resolvePort(),
  host: string = resolveHost(),
): Server {
  const app = createApp();
  const server = app.listen(port, host);

  server.once('listening', () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(
      `[server] ${SERVICE_NAME} listening on http://${host}:${listeningPort}`,
    );
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    const code = error.code ? ` (${error.code})` : '';
    console.error(`[server] HTTP server error${code}: ${error.message}`);
  });

  return server;
}

if (require.main === module) {
  startServer();
}
```
