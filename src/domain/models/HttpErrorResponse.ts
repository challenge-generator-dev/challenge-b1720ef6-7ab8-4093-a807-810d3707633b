export interface HttpErrorBody {
  code: string;
  message: string;
}

export interface HttpErrorResponseShape {
  error: HttpErrorBody;
}

/**
 * Cuerpo uniforme de error. El código es estable para los clientes; el mensaje
 * debe ser seguro y nunca incluir stack traces ni detalles internos.
 */
export class HttpErrorResponse {
  public error: HttpErrorBody;

  constructor(error: HttpErrorBody);
  constructor(code: string, message: string);
  constructor(response: HttpErrorResponseShape);
  constructor(
    errorOrCodeOrResponse: HttpErrorBody | HttpErrorResponseShape | string,
    message?: string
  ) {
    if (typeof errorOrCodeOrResponse === 'string') {
      this.error = {
        code: errorOrCodeOrResponse,
        message:
          message ?? 'The request could not be completed safely'
      };
      return;
    }

    if ('error' in errorOrCodeOrResponse) {
      this.error = {
        code: errorOrCodeOrResponse.error.code,
        message: errorOrCodeOrResponse.error.message
      };
      return;
    }

    this.error = {
      code: errorOrCodeOrResponse.code,
      message: errorOrCodeOrResponse.message
    };
  }

  static fromCode(code: string, message: string): HttpErrorResponse {
    return new HttpErrorResponse(code, message);
  }

  static fromBody(error: HttpErrorBody): HttpErrorResponse {
    return new HttpErrorResponse(error);
  }

  static fromShape(response: HttpErrorResponseShape): HttpErrorResponse {
    return new HttpErrorResponse(response);
  }

  static fromError(
    error: unknown,
    fallbackCode = 'INTERNAL_ERROR',
    fallbackMessage = 'An unexpected error occurred'
  ): HttpErrorResponse {
    if (!HttpErrorResponse.isErrorRecord(error)) {
      return new HttpErrorResponse(fallbackCode, fallbackMessage);
    }

    const code =
      typeof error.code === 'string' && error.code.trim().length > 0
        ? error.code
        : fallbackCode;
    const exposesMessage =
      error.expose === true ||
      error.name === 'ValidationError' ||
      error.name === 'ProductNotFoundError';
    const message =
      exposesMessage &&
      typeof error.message === 'string' &&
      error.message.trim().length > 0
        ? error.message
        : fallbackMessage;

    return new HttpErrorResponse(code, message);
  }

  static isHttpErrorResponse(
    value: unknown
  ): value is HttpErrorResponseShape {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const candidate = value as { error?: unknown };
    if (
      typeof candidate.error !== 'object' ||
      candidate.error === null
    ) {
      return false;
    }

    const body = candidate.error as {
      code?: unknown;
      message?: unknown;
    };

    return (
      typeof body.code === 'string' &&
      typeof body.message === 'string'
    );
  }

  private static isErrorRecord(
    error: unknown
  ): error is {
    code?: unknown;
    message?: unknown;
    name?: unknown;
    expose?: unknown;
  } {
    return typeof error === 'object' && error !== null;
  }
}

export default HttpErrorResponse;