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