const path = require('path');
const dotenv = require('dotenv');
const app = require('./app');
const connectDB = require('./config/db');
const { logger } = require('./utils/logger');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    logger.info(`Server listening on port ${PORT}`);
  });
}

startServer().catch((error) => {
  logger.error(`Server failed to start: ${error.message}`);
  process.exit(1);
});
