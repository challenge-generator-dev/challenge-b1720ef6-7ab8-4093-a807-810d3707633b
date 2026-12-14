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