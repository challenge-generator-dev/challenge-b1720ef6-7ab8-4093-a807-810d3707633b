export const INVALID_PRODUCT_ERROR_CODE = 'INVALID_PRODUCT';

export interface InvalidProductErrorOptions {
  message?: string;
  code?: string;
  details?: unknown;
  productId?: string;
}

export interface InvalidProductFailure {
  reason: string;
  productId?: string;
  field?: string;
}

/**
 * Error de integridad del catalogo: representa un producto que no puede
 * exponerse con seguridad a traves del contrato publico (por ejemplo, sin
 * identidad suficiente). No es un error de entrada del cliente, por eso se
 * mapea a 500 en la frontera HTTP y nunca expone su mensaje interno.
 */
export class InvalidProductError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly status: number;
  public readonly httpStatus: number;
  public readonly expose: boolean;
  public readonly details?: unknown;
  public readonly productId?: string;

  constructor(message: string, code?: string, details?: unknown);
  constructor(options: InvalidProductErrorOptions);
  constructor(messageOrOptions: string | InvalidProductErrorOptions, code?: string, details?: unknown);
  constructor(
    messageOrOptions: string | InvalidProductErrorOptions,
    code?: string,
    details?: unknown,
  ) {
    const resolved = InvalidProductError.resolve(messageOrOptions, code, details);
    super(resolved.message);
    this.name = 'InvalidProductError';
    Object.setPrototypeOf(this, new.target.prototype);

    this.code = resolved.code;
    this.details = resolved.details;
    this.productId = resolved.productId;
    this.statusCode = 500;
    this.status = 500;
    this.httpStatus = 500;
    this.expose = false;
  }

  static forReason(reason: string, context?: Omit<InvalidProductErrorOptions, 'message'>): InvalidProductError {
    const productId = InvalidProductError.normalizeProductId(context?.productId);
    const message = productId
      ? `Invalid product "${productId}": ${reason}`
      : `Invalid product: ${reason}`;
    return new InvalidProductError({
      message,
      code: context?.code,
      details: context?.details ?? { reason, productId },
      productId,
    });
  }

  static forProduct(productId: string, reason: string): InvalidProductError {
    return InvalidProductError.forReason(reason, { productId });
  }

  private static resolve(
    messageOrOptions: string | InvalidProductErrorOptions,
    code?: string,
    details?: unknown,
  ): Required<Pick<InvalidProductErrorOptions, 'message' | 'code'>> &
    Pick<InvalidProductErrorOptions, 'details' | 'productId'> {
    if (typeof messageOrOptions === 'string') {
      return {
        message: messageOrOptions.trim().length > 0 ? messageOrOptions : 'Invalid product state',
        code: InvalidProductError.normalizeCode(code),
        details,
      };
    }
    return {
      message:
        messageOrOptions.message && messageOrOptions.message.trim().length > 0
          ? messageOrOptions.message
          : 'Invalid product state',
      code: InvalidProductError.normalizeCode(messageOrOptions.code),
      details: messageOrOptions.details,
      productId: InvalidProductError.normalizeProductId(messageOrOptions.productId),
    };
  }

  private static normalizeCode(code?: string): string {
    const candidate = typeof code === 'string' ? code.trim() : '';
    return candidate.length > 0 ? candidate : INVALID_PRODUCT_ERROR_CODE;
  }

  private static normalizeProductId(productId?: string): string | undefined {
    if (typeof productId !== 'string') {
      return undefined;
    }
    const trimmed = productId.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }
}