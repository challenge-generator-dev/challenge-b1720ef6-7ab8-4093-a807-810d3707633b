import express, { type Express, type RequestHandler, type Router } from 'express';
import { buildDependencies, type AppDependencies } from './composition/dependencies';
import { httpErrorHandler } from './infrastructure/http/middleware/httpErrorHandler';
import { createProductCommandRouter } from './infrastructure/http/routes/productCommandRoutes';
import { createProductRoutes as createProductRouter } from './infrastructure/http/routes/productRoutes';

const JSON_BODY_LIMIT = '1mb';
const SERVICE_NAME = 'product-catalog-api';

// El montaje diferido evita ejecutar controladores de la superficie de práctica
// durante el arranque. Los routers se construyen en la primera petición que los necesita.
function createLazyRouter(factory: () => Router): RequestHandler {
  let router: Router | undefined;

  return (req, res, next) => {
    try {
      const activeRouter = router ?? factory();
      router = activeRouter;
      activeRouter(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}

export function createApp(dependencies: AppDependencies = buildDependencies()): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: JSON_BODY_LIMIT }));
  app.use(express.urlencoded({ extended: false, limit: JSON_BODY_LIMIT }));
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      service: SERVICE_NAME,
    });
  });

  app.use(
    createLazyRouter(() => createProductRouter(dependencies.productController)),
  );
  app.use(
    createLazyRouter(() =>
      createProductCommandRouter(dependencies.productCommandController),
    ),
  );

  app.use((req, res) => {
    res.status(404).json({
      error: {
        code: 'ROUTE_NOT_FOUND',
        message: `Cannot ${req.method} ${req.originalUrl}`,
      },
    });
  });

  app.use(httpErrorHandler);

  return app;
}

export default createApp;