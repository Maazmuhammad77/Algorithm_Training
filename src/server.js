import app from './app.js';
import env from './config/env.js';
import sequelize from './db/sequelize.js';

let server;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('[db] PostgreSQL connection established');
  } catch (error) {
    console.error('[db] Unable to connect to PostgreSQL:', error.message);
    process.exit(1);
  }

  server = app.listen(env.port, () => {
    console.log(`[server] Listening on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

async function shutdown(signal) {
  console.log(`\n[server] ${signal} received, shutting down...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await sequelize.close();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start();
