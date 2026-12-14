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