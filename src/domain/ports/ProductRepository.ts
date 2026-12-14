import { Product } from '../models/Product';
import { ProductQuery } from '../models/ProductQuery';

/**
 * Puerto de lectura del catalogo definido por el dominio.
 *
 * Los casos de uso dependen de esta abstraccion, nunca de un adaptador
 * concreto. Un adaptador que no encuentra un producto devuelve null; la
 * traduccion de esa ausencia a ProductNotFoundError pertenece a la capa de
 * aplicacion.
 */
export interface ProductRepository {
  /**
   * Lista los productos disponibles aplicando los filtros de la consulta.
   * La ausencia de consulta equivale a listar el catalogo completo en el
   * orden que garantice el adaptador.
   */
  list(query?: ProductQuery): Promise<Product[]>;

  /**
   * Busca un producto por su identificador exacto.
   * Devuelve null cuando no existe; no lanza errores de negocio.
   */
  findById(id: string): Promise<Product | null>;
}