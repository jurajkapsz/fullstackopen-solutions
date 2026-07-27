require("dotenv").config({ quiet: true });

const APP_PORT = process.env.APP_PORT;

const MONGODB_USERNAME = process.env.MONGODB_USERNAME;
const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD;
const MONGODB_URI = process.env.MONGODB_URI;
const TEST_MONGODB_URI = process.env.TEST_MONGODB_URI;

const mongoDbUrl =
  process.env.NODE_ENV === "test"
    ? `mongodb+srv://${MONGODB_USERNAME}:${MONGODB_PASSWORD}@${TEST_MONGODB_URI}`
    : `mongodb+srv://${MONGODB_USERNAME}:${MONGODB_PASSWORD}@${MONGODB_URI}`;

module.exports = { APP_PORT, mongoDbUrl };
