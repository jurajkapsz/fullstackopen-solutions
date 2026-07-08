const { test } = require("node:test");
const assert = require("node:assert");
const listHelper = require("../utils/list_helper");

test("dummy returns one", () => {
  // Arrange
  const blogs = [];

  // Act
  const result = listHelper.dummy(blogs);

  // Assert
  assert.strictEqual(result, 1);
});
