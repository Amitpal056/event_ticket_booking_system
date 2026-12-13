
// Run the API tests in Node and discover suites under server/tests.
module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],
  clearMocks: true,
  testTimeout: 60000,
  verbose: true,
};
