import type { Server } from 'node:http';
import { startServer } from './server';

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[server] ${signal} received. Closing HTTP server...`);

    server.close((error) => {
      if (error) {
        console.error(`[server] Error while closing HTTP server: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed.');
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export function main(): Server {
  return startServer();
}

if (require.main === module) {
  try {
    const server = main();
    registerGracefulShutdown(server);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[server] Unable to start HTTP server: ${message}`);
    process.exitCode = 1;
  }
}