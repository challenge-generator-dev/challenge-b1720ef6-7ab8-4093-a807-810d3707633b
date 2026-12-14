import { ProductQuery } from '../models/ProductQuery';

/**
 * Puerto de validación de parámetros HTTP del catálogo.
 * Recibe valores crudos de la petición y devuelve datos normalizados o lanza ValidationError.
 */
export interface RequestValidator {
  validateProductId(raw: unknown): string;
  validateListQuery(raw: unknown): ProductQuery;
}