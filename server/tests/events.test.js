const request = require("supertest");
const mongoose = require("mongoose");
const os = require("os");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../app");
const Event = require("../models/Event");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");

let mongoServer;
let adminCookie;
let userCookie;
const futureDate = (days = 10) => new Date(Date.now() + days * 86400000).toISOString();
const eventData = (overrides = {}) => ({
  name: "Summer Jazz Night", venue: "Central Hall", category: "Music",
  date: futureDate(), price: 45, description: "Live jazz", ...overrides,
});

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({ binary: { version: "8.0.12" } });
  await mongoose.connect(mongoServer.getUri(), { runtimeAdapters: { os } });
  const admin = await User.create({ name: "Admin", email: "admin@example.com", password: "hashed", role: "admin" });
  const user = await User.create({ name: "Member", email: "member@example.com", password: "hashed", role: "user" });
  adminCookie = `token=${generateToken(admin._id, admin.role)}`;
  userCookie = `token=${generateToken(user._id, user.role)}`;
}, 60000);

afterEach(async () => {
  await Event.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) await mongoServer.stop();
});

describe("/api/events", () => {
  test("requires authentication and admin access for event creation", async () => {
    expect((await request(app).post("/api/events").send(eventData())).status).toBe(401);
    expect((await request(app).post("/api/events").set("Cookie", userCookie).send(eventData())).status).toBe(403);
  });

  test("admin can create a valid event and invalid payloads are rejected", async () => {
    const response = await request(app).post("/api/events").set("Cookie", adminCookie).send(eventData());
    expect(response.status).toBe(201);
    expect(response.body.event.name).toBe("Summer Jazz Night");
    expect((await request(app).post("/api/events").set("Cookie", adminCookie).send({ ...eventData(), price: -1 })).status).toBe(400);
  });

  test("authenticated users can list only upcoming events", async () => {
    await Event.create([eventData(), eventData({ name: "Past Show", date: new Date(Date.now() - 86400000).toISOString() })]);
    expect((await request(app).get("/api/events")).status).toBe(401);
    const response = await request(app).get("/api/events").set("Cookie", userCookie);
    expect(response.status).toBe(200);
    expect(response.body.events.map((event) => event.name)).toEqual(["Summer Jazz Night"]);
  });

  test("searches upcoming events by name, venue, category, date, and price", async () => {
    await Event.create([
      eventData(),
      eventData({ name: "Indie Film", venue: "Riverside Cinema", category: "Film", price: 20, date: futureDate(20) }),
      eventData({ name: "Old Jazz Night", date: new Date(Date.now() - 86400000).toISOString() }),
    ]);
    const byName = await request(app).get("/api/events/search?name=jazz").set("Cookie", userCookie);
    expect(byName.body.events).toHaveLength(1);
    const byVenueCategory = await request(app).get("/api/events/search?venue=cinema&category=film").set("Cookie", userCookie);
    expect(byVenueCategory.body.events.map((event) => event.name)).toEqual(["Indie Film"]);
    const dateFrom = new Date(Date.now() + 15 * 86400000).toISOString();
    const byRange = await request(app).get(`/api/events/search?startDate=${encodeURIComponent(dateFrom)}&minPrice=15&maxPrice=25`).set("Cookie", userCookie);
    expect(byRange.body.events.map((event) => event.name)).toEqual(["Indie Film"]);
  });

  test("admin can update and delete an event; members cannot", async () => {
    const event = await Event.create(eventData());
    expect((await request(app).put(`/api/events/${event.id}`).set("Cookie", userCookie).send({ name: "Updated" })).status).toBe(403);
    const updated = await request(app).put(`/api/events/${event.id}`).set("Cookie", adminCookie).send({ name: "Updated Jazz" });
    expect(updated.status).toBe(200);
    expect(updated.body.event.name).toBe("Updated Jazz");
    expect((await request(app).delete(`/api/events/${event.id}`).set("Cookie", adminCookie)).status).toBe(200);
    expect(await Event.findById(event.id)).toBeNull();
  });
});
