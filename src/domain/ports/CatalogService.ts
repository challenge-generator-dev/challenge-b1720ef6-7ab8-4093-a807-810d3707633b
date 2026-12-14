import { Product } from '../models/Product';
import { ProductQuery } from '../models/ProductQuery';

/**
 * Puerto de casos de uso de consulta del catálogo.
 * La capa de infraestructura lo consume sin depender de la implementación concreta.
 */
export interface CatalogService {
  list(query?: ProductQuery): Promise<Product[]>;
  getById(id: string): Promise<Product>;
}