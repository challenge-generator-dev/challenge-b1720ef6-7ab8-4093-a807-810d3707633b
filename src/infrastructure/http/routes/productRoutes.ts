import { Router } from 'express';
import { ProductController } from '../controllers/ProductController';

export type ProductRoutesController = Pick<ProductController, 'registerRoutes'>;

// El router se construye desde la raíz de composición: esta capa HTTP no conoce
// el servicio de aplicación ni el adaptador de persistencia concretos.
export function createProductRoutes(controller: ProductRoutesController): Router {
  if (!controller || typeof controller.registerRoutes !== 'function') {
    throw new TypeError('ProductRoutes requires a controller able to register its routes');
  }

  const router = Router();
  controller.registerRoutes(router);
  return router;
}

export const buildProductRoutes = createProductRoutes;
export const productRoutes = createProductRoutes;

export default createProductRoutes;