// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import * as InvalidProductErrorModule from '../../../domain/errors/InvalidProductError';
import { ProductNotFoundError } from '../../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { HttpErrorResponse } from '../../../domain/models/HttpErrorResponse';

// Middleware final de Express: unifica el contrato de error sin filtrar detalles internos.
export function httpErrorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  throw new Error('TODO(reto): httpErrorHandler');
}

function isValidationError(error: unknown): error is ValidationError {
  throw new Error('TODO(reto): isValidationError');
}

function isProductNotFoundError(error: unknown): error is ProductNotFoundError {
  throw new Error('TODO(reto): isProductNotFoundError');
}

function isInvalidProductError(error: unknown): boolean {
  throw new Error('TODO(reto): isInvalidProductError');
}

function safeMessage(error: { message?: unknown }, fallback: string): string {
  throw new Error('TODO(reto): safeMessage');
}

function genericMessage(): string {
  throw new Error('TODO(reto): genericMessage');
}

function respond(res: Response, status: number, code: string, message: string): void {
  throw new Error('TODO(reto): respond');
}