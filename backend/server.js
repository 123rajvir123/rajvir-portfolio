import 'dotenv/config';
import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';

const PORT = Number(process.env.PORT) || 5000;
let server;

async function start() {
  try {
    await connectDB();
  } catch (error) {
    console.error('[startup] Could not connect to MongoDB:', error.message);
    console.error(
      '[startup] Check MONGODB_URI in backend/.env. For local development, start MongoDB or use a MongoDB Atlas connection string.',
    );
    process.exit(1);
  }

  server = app.listen(PORT, () => {
    console.log(`[server] API listening on http://localhost:${PORT}`);
  });
}

function shutdown(signal) {
  console.log(`\n[server] ${signal} received — shutting down gracefully...`);
  const finish = async () => {
    try {
      await disconnectDB();
    } catch (error) {
      console.error('[server] Error while closing MongoDB connection:', error.message);
    }
    process.exit(0);
  };

  if (server) {
    server.close(finish);
    // Do not hang indefinitely on open keep-alive connections.
    setTimeout(() => process.exit(1), 10000).unref();
  } else {
    finish();
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start();
