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