export interface ProductResponseSource {
  id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
}

export interface ProductResponseSnapshot {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

/**
 * Contrato público de un producto. Se mantiene separado de la entidad para
 * que cambios internos de persistencia no alteren la respuesta REST.
 */
export class ProductResponse {
  public id: string;
  public name: string;
  public price: number;
  public stock: number;
  public category: string;

  constructor(source: ProductResponseSource);
  constructor(
    id: string,
    name: string,
    price: number,
    stock: number,
    category?: string
  );
  constructor(
    sourceOrId: ProductResponseSource | string,
    name?: string,
    price?: number,
    stock?: number,
    category?: string
  ) {
    const source: ProductResponseSource =
      typeof sourceOrId === 'string'
        ? {
            id: sourceOrId,
            name: name as string,
            price: price as number,
            stock: stock as number,
            category
          }
        : sourceOrId;

    this.id = source.id;
    this.name = source.name;
    this.price = source.price;
    this.stock = source.stock;
    this.category = source.category ?? '';
  }

  static fromProduct(product: ProductResponseSource): ProductResponse {
    return new ProductResponse(product);
  }

  static fromEntity(product: ProductResponseSource): ProductResponse {
    return new ProductResponse(product);
  }

  static fromPrimitives(product: ProductResponseSource): ProductResponse {
    return new ProductResponse(product);
  }

  static toSnapshot(
    product: ProductResponseSource
  ): ProductResponseSnapshot {
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      stock: product.stock,
      category: product.category ?? ''
    };
  }

  static toJSON(product: ProductResponseSource): ProductResponseSnapshot {
    return ProductResponse.toSnapshot(product);
  }
}

export default ProductResponse;