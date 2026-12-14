export const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';
export const DEFAULT_VALIDATION_ERROR_CODE = VALIDATION_ERROR_CODE;

export interface ValidationErrorOptions {
  code?: string;
  message?: string;
  details?: unknown;
  statusCode?: number;
}

interface ResolvedValidationError {
  code: string;
  message: string;
  details?: unknown;
}

/**
 * Error de entrada inválida. El middleware HTTP lo traduce a 400 y conserva
 * el código estable para que el cliente no dependa del texto del mensaje.
 */
export class ValidationError extends Error {
  public readonly code: string;
  public readonly statusCode: number = 400;
  public readonly status: number = 400;
  public readonly httpStatus: number = 400;
  public readonly expose: boolean = true;
  public readonly details?: unknown;

  constructor(message: string, code?: string, details?: unknown);
  constructor(code: string, message: string, details?: unknown);
  constructor(options: ValidationErrorOptions);
  constructor(
    messageOrCodeOrOptions: string | ValidationErrorOptions,
    codeOrMessage?: string,
    details?: unknown
  ) {
    const resolved = ValidationError.resolve(
      messageOrCodeOrOptions,
      codeOrMessage,
      details
    );

    super(resolved.message);

    this.name = 'ValidationError';
    this.code = resolved.code;
    this.details = resolved.details;

    Object.setPrototypeOf(this, new.target.prototype);

    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, new.target);
    }
  }

  static forField(
    field: string,
    message: string,
    code = VALIDATION_ERROR_CODE
  ): ValidationError {
    return new ValidationError(code, message, { field });
  }

  static hasCode(value: unknown, code: string): boolean {
    return value instanceof ValidationError && value.code === code;
  }

  private static resolve(
    messageOrCodeOrOptions: string | ValidationErrorOptions,
    codeOrMessage?: string,
    details?: unknown
  ): ResolvedValidationError {
    if (typeof messageOrCodeOrOptions === 'object') {
      const options = messageOrCodeOrOptions;
      const code = ValidationError.normalizeCode(options.code);

      return {
        code,
        message:
          typeof options.message === 'string' &&
          options.message.trim().length > 0
            ? options.message
            : code,
        details: options.details ?? details
      };
    }

    const first = messageOrCodeOrOptions;

    if (codeOrMessage === undefined) {
      if (ValidationError.looksLikeCode(first)) {
        return { code: first, message: first, details };
      }

      return {
        code: VALIDATION_ERROR_CODE,
        message: first,
        details
      };
    }

    const second = codeOrMessage;
    const firstLooksLikeCode = ValidationError.looksLikeCode(first);
    const secondLooksLikeCode = ValidationError.looksLikeCode(second);

    if (firstLooksLikeCode && !secondLooksLikeCode) {
      return { code: first, message: second, details };
    }

    if (firstLooksLikeCode && secondLooksLikeCode) {
      return { code: first, message: second, details };
    }

    return {
      code: ValidationError.normalizeCode(second),
      message: first,
      details
    };
  }

  private static normalizeCode(code?: string): string {
    if (typeof code !== 'string' || code.trim().length === 0) {
      return VALIDATION_ERROR_CODE;
    }

    return code.trim();
  }

  private static looksLikeCode(value: string): boolean {
    const candidate = value.trim();

    if (
      candidate.length === 0 ||
      candidate.length > 80 ||
      /\s/.test(candidate)
    ) {
      return false;
    }

    return (
      /^[A-Z][A-Z0-9_.:-]*$/.test(candidate) ||
      /^[a-z][a-z0-9]*(?:[_.:-][a-z0-9]+)+$/.test(candidate)
    );
  }
}

export default ValidationError;