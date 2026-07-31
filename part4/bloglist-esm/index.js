import { app } from "./app.js";
import { APP_PORT } from "./utils/config.js";
import { closeDatabase, connectToDatabase } from "./utils/db.js";
import { error, info } from "./utils/logger.js";

let server;
let isShuttingDown = false;

async function startServer() {
  try {
    await connectToDatabase();

    server = app.listen(APP_PORT, () => {
      info(`Server running on port ${APP_PORT}`);
    });
  } catch {
    process.exitCode = 1;
  }
}

function closeServer() {
  return new Promise((resolve, reject) => {
    if (!server) return resolve();

    server.close((closeError) => {
      if (closeError) return reject(closeError);

      resolve();
    });
  });
}

async function shutdown(signal) {
  if (isShuttingDown) return;

  isShuttingDown = true;
  info(`Received ${signal}, shutting down`);

  try {
    await closeServer();
    await closeDatabase();
    process.exit(0);
  } catch (shutdownError) {
    error("Error during shutdown:", shutdownError.message);
    process.exit(1);
  }
}

process.once("SIGINT", function () {
  shutdown("SIGINT");
});

process.once("SIGTERM", function () {
  shutdown("SIGTERM");
});

startServer();
