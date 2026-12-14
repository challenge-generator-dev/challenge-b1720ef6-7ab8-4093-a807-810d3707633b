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