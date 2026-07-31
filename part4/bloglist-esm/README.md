# Blog list backend: ESM version

An alternative implementation of the official [Full Stack Open Part 4](https://fullstackopen.com/en/part4) bloglist backend exercises, rewritten to use native ESM and featuring different backend implementation choices.

## Features

- Uses native ES modules with explicit `.js` import extensions and named exports for application modules.
- Uses the MongoDB Node.js driver instead of Mongoose.
- Uses Zod for request, database-document, and response validation.
- Uses a different data-modeling approach: blog documents store a reference to their user, while users' blogs are derived through MongoDB aggregation instead of persisted as blog ID lists.
- Uses function declarations for standalone functions as a personal preference because they support hoisting, require less syntax, and are visually distinct from variable declarations.

## Configuration

Copy `.env.example` to `.env` and provide the MongoDB credentials.

This version separates the cluster connection from database selection:

- `MONGODB_HOST` and `MONGODB_APP_NAME` configure the MongoDB cluster.
- `MONGODB_DATABASE` selects the application database.
- `TEST_MONGODB_DATABASE` selects the test database.

Use database names different from the official `bloglist` backend to keep both implementations isolated.
