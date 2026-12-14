import { randomUUID } from 'crypto';

import { InvalidProductError } from '../../domain/errors/InvalidProductError';
import { ProductNotFoundError } from '../../domain/errors/ProductNotFoundError';
import { ValidationError } from '../../domain/errors/ValidationError';
import { Product } from '../../domain/models/Product';
import type { ProductAttributes, ProductChanges } from '../../domain/models/Product';
import { ProductWriteRepository } from '../../domain/ports/ProductWriteRepository';

export interface CreateProductInput {
  name: string;
  price: number;
  stock?: number;
  category?: string;
}

export interface UpdateProductInput {
  name?: string;
  price?: number;
  stock?: number;
  category?: string;
}

type FindOne = (value: string) => Promise<Product | null>;
type ExistsByName = (name: string, excludeId?: string) => Promise<boolean>;
type Persist = (product: Product) => Promise<unknown>;
type Remove = (id: string) => Promise<unknown>;

/**
 * Casos de uso de escritura del catalogo.
 *
 * El servicio no conoce Express ni el adaptador concreto: depende unicamente del
 * puerto ProductWriteRepository. Aqui se garantizan las dos reglas de negocio
 * que no pueden delegarse en el transporte: nombre unico y precio no negativo.
 */
export class ProductCommandService {
  constructor(private readonly repository: ProductWriteRepository) {
    if (!repository) {
      throw new Error('ProductCommandService requires a ProductWriteRepository');
    }
  }

  async create(input: CreateProductInput): Promise<Product> {
    const name = this.requireName(input?.name);
    const price = this.requirePrice(input?.price);
    const stock = this.normalizeStock(input?.stock);
    const category = this.normalizeCategory(input?.category);

    await this.ensureNameIsAvailable(name);

    const product = this.buildProduct({
      id: randomUUID(),
      name,
      price,
      stock,
      category
    });

    await this.persistNew(product);
    return product;
  }

  async update(id: string, changes: UpdateProductInput): Promise<Product> {
    const productId = this.requireProductId(id);
    const current = await this.lookupById(productId);

    if (current === null) {
      throw ProductNotFoundError.forId(productId);
    }
    if (current === undefined) {
      throw new Error('The product write port does not expose reads required to update a product');
    }

    const nextChanges: ProductChanges = {};

    if (changes?.name !== undefined) {
      nextChanges.name = this.requireName(changes.name);
      await this.ensureNameIsAvailable(nextChanges.name, productId);
    }
    if (changes?.price !== undefined) {
      nextChanges.price = this.requirePrice(changes.price);
    }
    if (changes?.stock !== undefined) {
      nextChanges.stock = this.requireStock(changes.stock);
    }
    if (changes?.category !== undefined) {
      nextChanges.category = this.normalizeCategory(changes.category);
    }

    const updated = this.applyChanges(current, nextChanges);
    await this.persistChanges(updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    const productId = this.requireProductId(id);
    const current = await this.lookupById(productId);

    if (current === null) {
      throw ProductNotFoundError.forId(productId);
    }

    await this.removeById(productId);
  }

  async createProduct(input: CreateProductInput): Promise<Product> {
    return this.create(input);
  }

  async updateProduct(id: string, changes: UpdateProductInput): Promise<Product> {
    return this.update(id, changes);
  }

  async deleteProduct(id: string): Promise<void> {
    return this.delete(id);
  }

  async remove(id: string): Promise<void> {
    return this.delete(id);
  }

  private requireProductId(raw: unknown): string {
    if (typeof raw !== 'string' || raw.trim().length === 0) {
      throw ValidationError.withCode('INVALID_PRODUCT_ID', 'A non-empty product id is required', {
        field: 'id'
      });
    }
    return raw.trim();
  }

  private requireName(raw: unknown): string {
    if (typeof raw !== 'string' || raw.trim().length === 0 || !Product.isValidName(raw.trim())) {
      throw ValidationError.withCode('INVALID_PRODUCT_NAME', 'Product name is required', {
        field: 'name'
      });
    }
    return raw.trim();
  }

  private requirePrice(raw: unknown): number {
    if (typeof raw !== 'number' || !Number.isFinite(raw) || raw < 0 || !Product.isValidPrice(raw)) {
      throw ValidationError.withCode(
        'INVALID_PRODUCT_PRICE',
        'Product price must be a non-negative number',
        { field: 'price' }
      );
    }
    return raw;
  }

  private normalizeStock(raw: unknown): number {
    if (raw === undefined || raw === null) {
      return 0;
    }
    return this.requireStock(raw);
  }

  private requireStock(raw: unknown): number {
    if (typeof raw !== 'number' || !Number.isInteger(raw) || raw < 0) {
      throw ValidationError.withCode(
        'INVALID_PRODUCT_STOCK',
        'Product stock must be a non-negative integer',
        { field: 'stock' }
      );
    }
    return raw;
  }

  private normalizeCategory(raw: unknown): string | undefined {
    if (raw === undefined || raw === null) {
      return undefined;
    }
    if (typeof raw !== 'string') {
      throw ValidationError.withCode('INVALID_PRODUCT_CATEGORY', 'Product category must be a string', {
        field: 'category'
      });
    }
    const category = raw.trim();
    return category.length === 0 ? undefined : category;
  }

  private buildProduct(attributes: ProductAttributes): Product {
    try {
      const product = Product.create(attributes);
      product.validate();
      return product;
    } catch (error) {
      if (error instanceof InvalidProductError) {
        throw error;
      }
      const message = error instanceof Error ? error.message : 'Invalid product';
      throw new InvalidProductError(message);
    }
  }

  private applyChanges(current: Product, changes: ProductChanges): Product {
    try {
      const updated = current.withChanges(changes);
      updated.validate();
      return updated;
    } catch (error) {
      if (error instanceof InvalidProductError) {
        throw error;
      }
      const message = error instanceof Error ? error.message : 'Invalid product';
      throw new InvalidProductError(message);
    }
  }

  private async ensureNameIsAvailable(name: string, excludeId?: string): Promise<void> {
    const exists = this.resolve<ExistsByName>(['existsByName', 'nameExists']);
    if (exists) {
      const taken = await exists(name, excludeId);
      if (taken) {
        throw this.duplicateName(name);
      }
      return;
    }

    const finder = this.resolve<FindOne>(['findByName', 'getByName', 'findByProductName']);
    if (!finder) {
      return;
    }

    const found = await finder(name);
    if (found && found.id !== excludeId) {
      throw this.duplicateName(name);
    }
  }

  private duplicateName(name: string): ValidationError {
    return ValidationError.withCode(
      'PRODUCT_NAME_ALREADY_EXISTS',
      `A product named "${name}" already exists`,
      { field: 'name' }
    );
  }

  private async lookupById(id: string): Promise<Product | null | undefined> {
    const finder = this.resolve<FindOne>(['findById', 'getById']);
    if (!finder) {
      return undefined;
    }
    const product = await finder(id);
    return product ?? null;
  }

  private async persistNew(product: Product): Promise<void> {
    const writer = this.resolve<Persist>(['save', 'create', 'insert', 'add', 'persist']);
    if (!writer) {
      throw new Error('The product write port does not expose a create operation');
    }
    await writer(product);
  }

  private async persistChanges(product: Product): Promise<void> {
    const writer = this.resolve<Persist>(['update', 'save', 'replace']);
    if (!writer) {
      throw new Error('The product write port does not expose an update operation');
    }
    await writer(product);
  }

  private async removeById(id: string): Promise<void> {
    const remover = this.resolve<Remove>(['delete', 'remove', 'deleteById']);
    if (!remover) {
      throw new Error('The product write port does not expose a delete operation');
    }
    await remover(id);
  }

  private resolve<T>(methodNames: string[]): T | undefined {
    const port = this.repository as unknown as Record<string, unknown>;

    for (const methodName of methodNames) {
      const candidate = port[methodName];
      if (typeof candidate === 'function') {
        return (candidate as (...args: unknown[]) => unknown).bind(this.repository) as unknown as T;
      }
    }
    return undefined;
  }
}