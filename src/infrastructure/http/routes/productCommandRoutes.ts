import { Router } from 'express';
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { ProductCommandController } from '../controllers/ProductCommandController';

export const PRODUCT_COMMAND_ROUTES = {
  collection: '/products',
  item: '/products/:id',
} as const;

type CommandHandler = (req: Request, res: Response, next: NextFunction) => unknown;
type ControllerSurface = Record<string, unknown>;

const CREATE_METHODS = ['create', 'createProduct', 'registerProduct', 'store'] as const;
const UPDATE_METHODS = ['update', 'updateProduct', 'replace', 'edit'] as const;
const DELETE_METHODS = ['remove', 'delete', 'deleteProduct', 'destroy'] as const;

// El router declara los tres comandos de escritura del catalogo. Si el controlador
// expone registerRoutes se delega en el para conservar su propio contrato de rutas;
// en caso contrario se resuelven sus handlers publicos sin acoplar el router a un
// nombre de metodo concreto.
export function createProductCommandRouter(commandController: ProductCommandController): Router {
  const router = Router();
  const surface = commandController as unknown as ControllerSurface;
  const registerRoutes = surface.registerRoutes;

  if (typeof registerRoutes === 'function') {
    (registerRoutes as (router: Router) => void).call(commandController, router);
    return router;
  }

  router.post(
    PRODUCT_COMMAND_ROUTES.collection,
    resolveCommandHandler(surface, CREATE_METHODS, 'creación'),
  );
  router.put(
    PRODUCT_COMMAND_ROUTES.item,
    resolveCommandHandler(surface, UPDATE_METHODS, 'actualización'),
  );
  router.delete(
    PRODUCT_COMMAND_ROUTES.item,
    resolveCommandHandler(surface, DELETE_METHODS, 'eliminación'),
  );

  return router;
}

function resolveCommandHandler(
  surface: ControllerSurface,
  candidates: readonly string[],
  operation: string,
): RequestHandler {
  const handler = candidates
    .map((name) => surface[name])
    .find((candidate): candidate is CommandHandler => typeof candidate === 'function');

  if (!handler) {
    return (_req, res) => {
      res.status(501).json({
        error: {
          code: 'COMMAND_HANDLER_NOT_AVAILABLE',
          message: `La operación de ${operation} no está disponible en el controlador.`,
        },
      });
    };
  }

  return (req, res, next) => {
    try {
      const result = handler.call(surface, req, res, next);
      if (result instanceof Promise) {
        result.catch(next);
      }
    } catch (error) {
      next(error);
    }
  };
}

export const buildProductCommandRouter = createProductCommandRouter;
export default createProductCommandRouter;