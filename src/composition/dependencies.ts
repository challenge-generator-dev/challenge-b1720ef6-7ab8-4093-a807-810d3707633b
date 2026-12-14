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