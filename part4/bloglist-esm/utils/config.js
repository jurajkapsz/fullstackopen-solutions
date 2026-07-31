import dotenv from "dotenv";

dotenv.config({ quiet: true });

export const APP_PORT = process.env.APP_PORT;

const MONGODB_USERNAME = process.env.MONGODB_USERNAME;
const MONGODB_PASSWORD = process.env.MONGODB_PASSWORD;
const MONGODB_HOST = process.env.MONGODB_HOST;
const MONGODB_APP_NAME = process.env.MONGODB_APP_NAME;
const MONGODB_DATABASE = process.env.MONGODB_DATABASE;
const TEST_MONGODB_DATABASE = process.env.TEST_MONGODB_DATABASE;

export const mongoDbName =
  process.env.NODE_ENV === "test"
    ? TEST_MONGODB_DATABASE
    : MONGODB_DATABASE;

export const mongoDbUrl = `mongodb+srv://${MONGODB_USERNAME}:${MONGODB_PASSWORD}@${MONGODB_HOST}/?appName=${MONGODB_APP_NAME}`;
