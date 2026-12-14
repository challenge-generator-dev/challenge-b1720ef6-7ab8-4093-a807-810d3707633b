import { ProductPresenter } from '../application/presenters/ProductPresenter';
import { Product } from '../domain/models/Product';
import { ProductResponse } from '../domain/models/ProductResponse';
import { InvalidProductError } from '../domain/errors/InvalidProductError';

describe('ProductPresenter', () => {
  let presenter: ProductPresenter;

  beforeEach(() => {
    presenter = new ProductPresenter();
  });

  it('Presenta un producto con su contrato público', () => {
    const product = Object.assign(
      new Product({
        id: 'prod-001',
        name: 'Teclado mecánico',
        price: 250000,
        stock: 12,
        category: 'perifericos',
      }),
      { cost: 140000 },
    );

    const response = presenter.toProductResponse(product);

    expect(response).toBeInstanceOf(ProductResponse);
    expect(response).toMatchObject({
      id: 'prod-001',
      name: 'Teclado mecánico',
      price: 250000,
      stock: 12,
      category: 'perifericos',
    });
    expect(response).not.toHaveProperty('cost');
    expect(Object.keys(response).sort()).toEqual(['category', 'id', 'name', 'price', 'stock']);
  });

  it('Presenta el listado conservando el orden', () => {
    const products = [
      new Product({ id: 'p-2', name: 'Mouse', price: 80, stock: 4, category: 'perifericos' }),
      new Product({ id: 'p-1', name: 'Monitor', price: 900, stock: 2, category: 'pantallas' }),
      new Product({ id: 'p-3', name: 'Cable HDMI', price: 15, stock: 30, category: 'accesorios' }),
    ];

    const responses = presenter.toProductListResponse(products);

    expect(responses).toHaveLength(3);
    expect(responses.map((response) => response.id)).toEqual(['p-2', 'p-1', 'p-3']);
    expect(responses.map((response) => response.name)).toEqual(['Mouse', 'Monitor', 'Cable HDMI']);
    expect(responses.every((response) => response instanceof ProductResponse)).toBe(true);
  });

  it('Presenta un catálogo vacío', () => {
    expect(() => presenter.toProductListResponse([])).not.toThrow();
    expect(presenter.toProductListResponse([])).toEqual([]);
  });

  it('Rechaza un producto sin identidad', () => {
    const withoutId = {
      name: 'Producto anónimo',
      price: 10,
      stock: 1,
      category: 'accesorios',
    } as unknown as Product;
    const withEmptyId = {
      id: '   ',
      name: 'Producto sin identidad',
      price: 10,
      stock: 1,
      category: 'accesorios',
    } as unknown as Product;

    expect(() => presenter.toProductResponse(withoutId)).toThrow(InvalidProductError);
    expect(() => presenter.toProductResponse(withEmptyId)).toThrow(InvalidProductError);

    let partial: ProductResponse | undefined;
    try {
      partial = presenter.toProductResponse(withoutId);
    } catch (error) {
      expect(error).toBeInstanceOf(InvalidProductError);
    }
    expect(partial).toBeUndefined();
  });

  it('Omite opcionales ausentes sin inventar valores', () => {
    const product = new Product({
      id: 'p-9',
      name: 'Auriculares',
      price: 120,
      stock: 7,
      category: 'audio',
    });

    const response = presenter.toProductResponse(product);

    expect(response).not.toHaveProperty('description');
    expect('description' in response).toBe(false);
    expect(response).toMatchObject({
      id: 'p-9',
      name: 'Auriculares',
      price: 120,
      stock: 7,
      category: 'audio',
    });
  });
});