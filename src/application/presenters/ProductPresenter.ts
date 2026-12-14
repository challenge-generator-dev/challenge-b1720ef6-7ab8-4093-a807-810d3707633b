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