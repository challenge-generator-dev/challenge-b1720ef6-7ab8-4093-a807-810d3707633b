import { Product } from '../models/Product';

/**
 * Puerto de escritura del catalogo. Complementa a ProductRepository con las
 * operaciones de modificacion y con las consultas de integridad que el
 * servicio de comandos necesita antes de persistir (unicidad de nombre).
 *
 * El dominio define el contrato; el adaptador concreto decide como almacenar
 * y nunca expone su almacenamiento interno al nucleo.
 */
export interface ProductWriteRepository {
  /**
   * Persiste un producto nuevo. El adaptador debe conservar la identidad del
   * agregado tal como la entrega el dominio.
   */
  create(product: Product): Promise<void>;

  /**
   * Reemplaza el estado persistido de un producto existente identificado por
   * su id. No crea productos nuevos: la ausencia se resuelve en aplicacion.
   */
  update(product: Product): Promise<void>;

  /**
   * Elimina un producto por identificador. La operacion es silenciosa cuando
   * el producto ya no existe.
   */
  delete(id: string): Promise<void>;

  /**
   * Verifica existencia por identificador para que la aplicacion decida entre
   * crear, actualizar o reportar ProductNotFoundError.
   */
  existsById(id: string): Promise<boolean>;

  /**
   * Verifica si un nombre ya esta ocupado. Cuando se informa excludeId, el
   * propio producto queda fuera de la comparacion, lo que permite actualizar
   * sin colisionar consigo mismo.
   */
  existsByName(name: string, excludeId?: string): Promise<boolean>;
}