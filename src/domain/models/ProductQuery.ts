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