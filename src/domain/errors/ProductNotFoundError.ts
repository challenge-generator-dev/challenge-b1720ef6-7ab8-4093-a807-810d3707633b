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