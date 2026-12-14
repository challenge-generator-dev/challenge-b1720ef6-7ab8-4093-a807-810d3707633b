export interface ProductAttributes {
  id: string;
  name: string;
  price: number;
  stock: number;
  category?: string;
}

export interface ProductSnapshot {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
}

export type ProductChanges = Partial<Omit<ProductAttributes, 'id'>>;

/**
 * Entidad central del catálogo. Las invariantes viven en el dominio para que
 * ningún adaptador pueda persistir un producto con nombre vacío o precio negativo.
 */
export class Product {
  public id: string;
  public name: string;
  public price: number;
  public stock: number;
  public category: string;

  constructor(attributes: ProductAttributes);
  constructor(
    id: string,
    name: string,
    price: number,
    stock: number,
    category?: string
  );
  constructor(
    idOrAttributes: string | ProductAttributes,
    name?: string,
    price?: number,
    stock?: number,
    category?: string
  ) {
    const attributes: ProductAttributes =
      typeof idOrAttributes === 'string'
        ? {
            id: idOrAttributes,
            name: name as string,
            price: price as number,
            stock: stock as number,
            category
          }
        : idOrAttributes;

    this.id = Product.normalizeId(attributes.id);
    this.name = Product.normalizeName(attributes.name);
    this.price = Product.normalizePrice(attributes.price);
    this.stock = Product.normalizeStock(attributes.stock);
    this.category = Product.normalizeCategory(attributes.category);
  }

  static create(attributes: ProductAttributes): Product;
  static create(
    id: string,
    name: string,
    price: number,
    stock: number,
    category?: string
  ): Product;
  static create(
    idOrAttributes: string | ProductAttributes,
    name?: string,
    price?: number,
    stock?: number,
    category?: string
  ): Product {
    if (typeof idOrAttributes === 'string') {
      return new Product(
        idOrAttributes,
        name as string,
        price as number,
        stock as number,
        category
      );
    }

    return new Product(idOrAttributes);
  }

  static fromPrimitives(attributes: ProductAttributes): Product {
    return new Product(attributes);
  }

  static fromSnapshot(snapshot: ProductSnapshot): Product {
    return new Product(snapshot);
  }

  static isValidName(name: unknown): name is string {
    return typeof name === 'string' && name.trim().length > 0;
  }

  static isValidPrice(price: unknown): price is number {
    return (
      typeof price === 'number' && Number.isFinite(price) && price >= 0
    );
  }

  validate(): void {
    this.id = Product.normalizeId(this.id);
    this.name = Product.normalizeName(this.name);
    this.price = Product.normalizePrice(this.price);
    this.stock = Product.normalizeStock(this.stock);
    this.category = Product.normalizeCategory(this.category);
  }

  isValid(): boolean {
    try {
      this.validate();
      return true;
    } catch {
      return false;
    }
  }

  rename(name: string): void {
    this.name = Product.normalizeName(name);
  }

  changePrice(price: number): void {
    this.price = Product.normalizePrice(price);
  }

  changeStock(stock: number): void {
    this.stock = Product.normalizeStock(stock);
  }

  update(changes: ProductChanges): void {
    const candidate = this.withChanges(changes);
    this.name = candidate.name;
    this.price = candidate.price;
    this.stock = candidate.stock;
    this.category = candidate.category;
  }

  withChanges(changes: ProductChanges): Product {
    return new Product({
      id: this.id,
      name: changes.name ?? this.name,
      price: changes.price ?? this.price,
      stock: changes.stock ?? this.stock,
      category: changes.category ?? this.category
    });
  }

  hasStock(quantity: number): boolean {
    return (
      Number.isInteger(quantity) &&
      quantity > 0 &&
      this.stock >= quantity
    );
  }

  isAvailable(): boolean {
    return this.stock > 0;
  }

  toSnapshot(): ProductSnapshot {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      stock: this.stock,
      category: this.category
    };
  }

  toPrimitives(): ProductSnapshot {
    return this.toSnapshot();
  }

  toJSON(): ProductSnapshot {
    return this.toSnapshot();
  }

  private static normalizeId(id: string): string {
    if (typeof id !== 'string' || id.trim().length === 0) {
      throw new TypeError('Product id is required');
    }

    return id.trim();
  }

  private static normalizeName(name: string): string {
    if (!Product.isValidName(name)) {
      throw new Error('Product name cannot be empty');
    }

    return name.trim();
  }

  private static normalizePrice(price: number): number {
    if (!Product.isValidPrice(price)) {
      throw new RangeError('Product price must be a non-negative number');
    }

    return price;
  }

  private static normalizeStock(stock: number): number {
    if (
      typeof stock !== 'number' ||
      !Number.isFinite(stock) ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
      throw new RangeError('Product stock must be a non-negative integer');
    }

    return stock;
  }

  private static normalizeCategory(category?: string): string {
    if (category === undefined || category === null) {
      return '';
    }

    if (typeof category !== 'string') {
      throw new TypeError('Product category must be a string');
    }

    return category.trim();
  }
}

export default Product;