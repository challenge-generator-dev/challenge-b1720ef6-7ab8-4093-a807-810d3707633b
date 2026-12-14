import type { Server } from 'node:http';
import { createApp } from './app';

const DEFAULT_PORT = 3000;
const DEFAULT_HOST = '0.0.0.0';
const SERVICE_NAME = 'product-catalog-api';

// La configuración local tiene valores por defecto para que una variable ausente
// o inválida no impida que el proceso quede escuchando peticiones HTTP.
export function resolvePort(rawValue: string | undefined = process.env.PORT): number {
  const normalized = rawValue?.trim();

  if (!normalized) {
    return DEFAULT_PORT;
  }

  if (!/^\d+$/.test(normalized)) {
    console.warn(`[server] Invalid PORT value "${rawValue}". Using ${DEFAULT_PORT}.`);
    return DEFAULT_PORT;
  }

  const port = Number(normalized);

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    console.warn(`[server] PORT out of range "${rawValue}". Using ${DEFAULT_PORT}.`);
    return DEFAULT_PORT;
  }

  return port;
}

export function resolveHost(rawValue: string | undefined = process.env.HOST): string {
  const host = rawValue?.trim();
  return host && host.length > 0 ? host : DEFAULT_HOST;
}

export function startServer(
  port: number = resolvePort(),
  host: string = resolveHost(),
): Server {
  const app = createApp();
  const server = app.listen(port, host);

  server.once('listening', () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(
      `[server] ${SERVICE_NAME} listening on http://${host}:${listeningPort}`,
    );
  });

  server.on('error', (error: NodeJS.ErrnoException) => {
    const code = error.code ? ` (${error.code})` : '';
    console.error(`[server] HTTP server error${code}: ${error.message}`);
  });

  return server;
}

if (require.main === module) {
  startServer();
}