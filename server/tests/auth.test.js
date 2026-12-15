
const request = require("supertest");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const bcrypt = require("bcrypt");
const os = require("os");

const app = require("../app");
const User = require("../models/User");

let mongoServer;

// Each test runs against an isolated in-memory MongoDB database.
beforeAll(async () => {
  // Pin a stable MongoDB release; the mongodb-memory-server default can move
  // ahead of the MongoDB driver bundled with the installed Mongoose version.
  mongoServer = await MongoMemoryServer.create({ binary: { version: "8.0.12" } });

  await mongoose.connect(mongoServer.getUri(), { runtimeAdapters: { os } });
}, 60000);

afterEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("POST /auth/register", () => {

  const validUser = {
    name: "Amit Pal",
    email: "amit@example.com",
    password: "Amit@12345",
  };

  // TEST 1: Successful registration
  test("should register a new user successfully", async () => {
    const response = await request(app)
      .post("/auth/register")
      .send(validUser);

    expect(response.statusCode).toBe(201);

    expect(response.body.message).toBe(
      "User registered successfully"
    );

    expect(response.body.user).toHaveProperty("id");
    expect(response.body.user.name).toBe(validUser.name);
    expect(response.body.user.email).toBe(validUser.email);
  });

  test("sets cross-site cookie attributes in production", async () => {
    const originalEnvironment = process.env.ENVIRONMENT;
    process.env.ENVIRONMENT = "production";

    try {
      const response = await request(app)
        .post("/auth/register")
        .send(validUser);

      expect(response.statusCode).toBe(201);
      expect(response.headers["set-cookie"][0]).toContain("SameSite=None");
      expect(response.headers["set-cookie"][0]).toContain("Secure");
    } finally {
      if (originalEnvironment === undefined) {
        delete process.env.ENVIRONMENT;
      } else {
        process.env.ENVIRONMENT = originalEnvironment;
      }
    }
  });

  // TEST 2: Missing fields
  test("should reject registration if required fields are missing", async () => {
    const response = await request(app)
      .post("/auth/register")
      .send({
        name: "Amit Pal",
        email: "amit@example.com",
      });

    expect(response.statusCode).toBe(400);
  });

  // TEST 3: Invalid email
  test("should reject an invalid email address", async () => {
    const response = await request(app)
      .post("/auth/register")
      .send({
        ...validUser,
        email: "amit-invalid-email",
      });

    expect(response.statusCode).toBe(400);
  });

  // TEST 4: Weak password
  test("should reject a password shorter than 8 characters", async () => {
    const response = await request(app)
      .post("/auth/register")
      .send({
        ...validUser,
        password: "12345",
      });

    expect(response.statusCode).toBe(400);
  });

  // TEST 5: Duplicate email
  test("should reject registration if email already exists", async () => {
    await User.create(validUser);

    const response = await request(app)
      .post("/auth/register")
      .send(validUser);

    expect(response.statusCode).toBe(409);
  });

  // TEST 6: Password hashing
  test("should store the password in hashed format", async () => {
    await request(app)
      .post("/auth/register")
      .send(validUser);

    const savedUser = await User.findOne({
      email: validUser.email,
    });

    expect(savedUser).not.toBeNull();
    expect(savedUser.password).not.toBe(validUser.password);

    const isPasswordCorrect = await bcrypt.compare(
      validUser.password,
      savedUser.password
    );

    expect(isPasswordCorrect).toBe(true);
  });

  // TEST 7: Password must not be returned
  test("should not expose password in the response", async () => {
    const response = await request(app)
      .post("/auth/register")
      .send(validUser);

    expect(response.body.user).not.toHaveProperty("password");
  });

  // TEST 8: Normalize email
  test("should store email in lowercase and trim whitespace", async () => {
    await request(app)
      .post("/auth/register")
      .send({
        ...validUser,
        email: "  AMIT@EXAMPLE.COM  ",
      });

    const savedUser = await User.findOne({
      email: "amit@example.com",
    });

    expect(savedUser).not.toBeNull();
    expect(savedUser.email).toBe("amit@example.com");
  });

});
