import type { NextFunction, Request, Response } from 'express';
import { ProductValidationRules } from '../application/validation/ProductValidationRules';
import { ProductNotFoundError } from '../domain/errors/ProductNotFoundError';
import { ValidationError } from '../domain/errors/ValidationError';
import * as InvalidProductErrorModule from '../domain/errors/InvalidProductError';
import { ProductQuery } from '../domain/models/ProductQuery';
import { httpErrorHandler } from '../infrastructure/http/middleware/httpErrorHandler';

interface ResponseState {
  statusCode: number | null;
  body: unknown;
  headersSent: boolean;
}

interface ResponseDouble {
  response: Response;
  state: ResponseState;
  status: jest.Mock;
  json: jest.Mock;
}

function createResponseDouble(headersSent = false): ResponseDouble {
  const state: ResponseState = { statusCode: null, body: undefined, headersSent };
  const response = {
    headersSent,
    status: jest.fn(),
    json: jest.fn(),
  };
  response.status.mockImplementation((statusCode: number) => {
    state.statusCode = statusCode;
    return response;
  });
  response.json.mockImplementation((payload: unknown) => {
    state.body = payload;
    return response;
  });
  return {
    response: response as unknown as Response,
    state,
    status: response.status,
    json: response.json,
  };
}

function captureError(action: () => unknown): unknown {
  try {
    action();
  } catch (error) {
    return error;
  }
  throw new Error('Expected the action to throw an error');
}

function expectValidationError(error: unknown, code: string): ValidationError {
  expect(error).toBeInstanceOf(ValidationError);
  const validationError = error as ValidationError;
  expect(validationError.code).toBe(code);
  return validationError;
}

function createInvalidProductError(): Error {
  const exported = (InvalidProductErrorModule as unknown as { InvalidProductError?: unknown }).InvalidProductError;
  if (typeof exported === 'function') {
    try {
      const instance = new (exported as new (message?: string) => Error)('Invalid product integrity');
      if (instance instanceof Error) {
        return instance;
      }
    } catch {
      // Se usa una forma estructural para no acoplar la prueba al constructor concreto.
    }
  }
  const fallback = new Error('Invalid product integrity');
  fallback.name = 'InvalidProductError';
  return fallback;
}

describe('ProductValidationRules', () => {
  const rules = new ProductValidationRules();

  it('Acepta un identificador válido', () => {
    expect(rules.validateProductId('prod-123')).toBe('prod-123');
  });

  it('Normaliza una consulta válida', () => {
    const query = rules.validateListQuery({ category: 'tools', limit: '20' });

    expect(query).toBeInstanceOf(ProductQuery);
    expect(query.category).toBe('tools');
    expect(query.limit).toBe(20);
  });

  it('Rechaza un identificador vacío', () => {
    const error = captureError(() => rules.validateProductId('   '));

    expectValidationError(error, 'INVALID_PRODUCT_ID');
  });

  it('Rechaza un límite inválido', () => {
    for (const limit of [0, -1, 2.5, 'abc']) {
      const error = captureError(() => rules.validateListQuery({ limit }));

      expectValidationError(error, 'INVALID_PRODUCT_QUERY');
    }
  });

  it('Rechaza parámetros no soportados', () => {
    const error = captureError(() =>
      rules.validateListQuery({ category: 'tools', unexpected: 'x' })
    );

    const validationError = expectValidationError(error, 'INVALID_PRODUCT_QUERY');
    const evidence = JSON.stringify({
      message: validationError.message,
      details: validationError.details,
    });
    expect(evidence).toContain('unexpected');
  });
});

describe('httpErrorHandler', () => {
  it('Convierte validación inválida en 400', () => {
    const error = ValidationError.withCode('INVALID_PRODUCT_NAME', 'name must not be empty', {
      field: 'name',
    });
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(400);
    const body = double.state.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('INVALID_INPUT');
    expect(body.error.message).toBe('name must not be empty');
    expect(JSON.stringify(body)).not.toContain('at ');
    expect(next).not.toHaveBeenCalled();
  });

  it('Convierte producto ausente en 404', () => {
    const error = ProductNotFoundError.forId('prod-999');
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(404);
    const body = double.state.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('PRODUCT_NOT_FOUND');
    expect(next).not.toHaveBeenCalled();
  });

  it('Oculta un error desconocido', () => {
    const error = new Error('sensitive internal detail');
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(500);
    const body = double.state.body as { error: { code: string; message: string } };
    expect(body.error.code).toBe('INTERNAL_ERROR');
    expect(body.error.message).toBe('An unexpected error occurred');
    expect(JSON.stringify(body)).not.toContain('sensitive internal detail');
    expect(JSON.stringify(body)).not.toContain('at ');
    expect(next).not.toHaveBeenCalled();
  });

  it('Trata una falla de integridad como error interno', () => {
    const error = createInvalidProductError();
    const double = createResponseDouble();
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(double.state.statusCode).toBe(500);
    const body = double.state.body as { error?: { code?: string; message?: string } };
    expect(body.error?.code).toBe('INTERNAL_ERROR');
    expect(body.error?.message).toBe('An unexpected error occurred');
    expect(JSON.stringify(body)).not.toContain('Invalid product integrity');
    expect(JSON.stringify(body)).not.toContain('"price"');
    expect(next).not.toHaveBeenCalled();
  });

  it('Delega cuando la respuesta ya comenzó', () => {
    const error = new Error('connection aborted');
    const double = createResponseDouble(true);
    const next = jest.fn();

    httpErrorHandler(error, {} as Request, double.response, next as unknown as NextFunction);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next.mock.calls[0][0]).toBe(error);
    expect(double.status).not.toHaveBeenCalled();
    expect(double.json).not.toHaveBeenCalled();
  });
});