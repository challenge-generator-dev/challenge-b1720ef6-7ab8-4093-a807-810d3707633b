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