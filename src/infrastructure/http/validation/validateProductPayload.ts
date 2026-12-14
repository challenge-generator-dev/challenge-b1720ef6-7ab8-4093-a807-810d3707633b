import { z } from 'zod';
import type { NextFunction, Request, Response } from 'express';
import { ValidationError } from '../../../domain/errors/ValidationError';

const productFields = {
  name: z.string().trim().min(1),
  price: z.number().finite().nonnegative(),
  stock: z.number().int().nonnegative(),
  category: z.string().trim().max(80).optional(),
};

// El contrato de entrada se mantiene estricto para detectar propiedades no soportadas
// antes de que el cuerpo llegue a los casos de uso.
export const productPayloadSchema = z.object(productFields).strict();
export const createProductPayloadSchema = productPayloadSchema;
export const productSchema = productPayloadSchema;

// Las actualizaciones admiten cambios parciales, pero exigen al menos un campo útil.
export const updateProductPayloadSchema = z
  .object(productFields)
  .partial()
  .strict()
  .refine((value) => Object.values(value).some((field) => field !== undefined), {
    message: 'At least one product field must be provided',
  });

export type ProductPayload = z.infer<typeof productPayloadSchema>;
export type CreateProductPayload = ProductPayload;
export type ProductUpdatePayload = z.infer<typeof updateProductPayloadSchema>;
export type UpdateProductPayload = ProductUpdatePayload;

function toValidationError(error: z.ZodError): ValidationError {
  const issues = error.issues.map((issue) => ({
    field: issue.path.length > 0 ? issue.path.map((segment) => String(segment)).join('.') : 'body',
    code: issue.code,
    message: issue.message,
  }));

  return ValidationError.withCode(
    'VALIDATION_ERROR',
    'El cuerpo del producto no cumple el contrato esperado.',
    { issues },
  );
}

function parseProductPayload(payload: unknown): ProductPayload {
  const result = productPayloadSchema.safeParse(payload);

  if (!result.success) {
    throw toValidationError(result.error);
  }

  return result.data;
}

function parseProductUpdatePayload(payload: unknown): ProductUpdatePayload {
  const result = updateProductPayloadSchema.safeParse(payload);

  if (!result.success) {
    throw toValidationError(result.error);
  }

  return result.data;
}

function runAsMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
  parser: (payload: unknown) => ProductPayload | ProductUpdatePayload,
): void {
  try {
    const validatedPayload = parser(request.body);
    request.body = validatedPayload;
    response.locals.validatedProductPayload = validatedPayload;
    next();
  } catch (error) {
    next(error);
  }
}

// La misma función puede consumirse como validador puro o como middleware de Express.
// En el primer caso devuelve el payload tipado; en el segundo lo deja normalizado en req.body.
export function validateProductPayload(payload: unknown): ProductPayload;
export function validateProductPayload(req: Request, res: Response, next: NextFunction): void;
export function validateProductPayload(
  payloadOrRequest: unknown,
  response?: Response,
  next?: NextFunction,
): ProductPayload | void {
  if (response !== undefined && next !== undefined) {
    runAsMiddleware(payloadOrRequest as Request, response, next, parseProductPayload);
    return;
  }

  return parseProductPayload(payloadOrRequest);
}

export function validateProductUpdatePayload(payload: unknown): ProductUpdatePayload;
export function validateProductUpdatePayload(req: Request, res: Response, next: NextFunction): void;
export function validateProductUpdatePayload(
  payloadOrRequest: unknown,
  response?: Response,
  next?: NextFunction,
): ProductUpdatePayload | void {
  if (response !== undefined && next !== undefined) {
    runAsMiddleware(payloadOrRequest as Request, response, next, parseProductUpdatePayload);
    return;
  }

  return parseProductUpdatePayload(payloadOrRequest);
}

export const validateCreateProductPayload = validateProductPayload;

export class ProductPayloadValidator {
  validate(payload: unknown): ProductPayload {
    return validateProductPayload(payload);
  }

  validateCreate(payload: unknown): ProductPayload {
    return validateProductPayload(payload);
  }

  validateUpdate(payload: unknown): ProductUpdatePayload {
    return validateProductUpdatePayload(payload);
  }
}

export const productPayloadValidator = new ProductPayloadValidator();

export default validateProductPayload;