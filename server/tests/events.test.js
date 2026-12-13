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

// Keep event dates relative to the test run so date filters remain deterministic.
const futureDate = (days = 10) =>
  new Date(Date.now() + days * 86400000).toISOString();

// The API accepts event-prefixed field names when creating an event.
const eventPayload = (overrides = {}) => ({
  eventName: "Summer Jazz Night",
  eventVenue: "Central Hall",
  eventCategory: "concert",
  eventDate: futureDate(),
  eventTime: "19:30",
  eventPrice: 45,
  eventCode: "JAZZ-001",
  eventSeats: 100,
  ...overrides,
});

// Database fixtures use the model's stored field names.
const eventRecord = (overrides = {}) => ({
  eventCode: "JAZZ-001",
  name: "Summer Jazz Night",
  venue: "Central Hall",
  category: "concert",
  date: futureDate(),
  time: "19:30",
  price: 45,
  seats: 100,
  ...overrides,
});

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create({ binary: { version: "8.0.12" } });
  await mongoose.connect(mongoServer.getUri(), { runtimeAdapters: { os } });

  const admin = await User.create({
    name: "Admin",
    email: "admin@example.com",
    password: "hashed",
    role: "admin",
  });
  const user = await User.create({
    name: "Member",
    email: "member@example.com",
    password: "hashed",
    role: "user",
  });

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

describe("/events", () => {
  test("requires authentication and admin access to create events", async () => {
    expect((await request(app).post("/events").send(eventPayload())).status).toBe(401);
    expect(
      (await request(app)
        .post("/events")
        .set("Cookie", userCookie)
        .send(eventPayload())).status,
    ).toBe(403);
  });

  test("admin can create a valid event and invalid event data is rejected", async () => {
    const response = await request(app)
      .post("/events")
      .set("Cookie", adminCookie)
      .send(eventPayload());

    expect(response.status).toBe(201);
    expect(response.body.event.name).toBe("Summer Jazz Night");

    const invalid = await request(app)
      .post("/events")
      .set("Cookie", adminCookie)
      .send(eventPayload({ eventCode: "JAZZ-002", eventPrice: -1 }));
    expect(invalid.status).toBe(400);
  });

  test("authenticated users can list events including past events", async () => {
    await Event.create([
      eventRecord(),
      eventRecord({
        eventCode: "PAST-001",
        name: "Past Show",
        date: new Date(Date.now() - 86400000).toISOString(),
        time: "18:00",
      }),
    ]);

    expect((await request(app).get("/events")).status).toBe(401);
    const response = await request(app)
      .get("/events")
      .set("Cookie", userCookie);

    expect(response.status).toBe(200);
    expect(response.body.events.map((event) => event.name).sort()).toEqual([
      "Past Show",
      "Summer Jazz Night",
    ]);
  });

  test("searches by event name or code and applies venue, category, date, and price filters", async () => {
    await Event.create([
      eventRecord(),
      eventRecord({
        eventCode: "FILM-002",
        name: "Indie Film",
        venue: "Riverside Cinema",
        category: "theatre",
        price: 20,
        date: futureDate(20),
      }),
      eventRecord({
        eventCode: "PAST-003",
        name: "Past Show",
        date: new Date(Date.now() - 86400000).toISOString(),
      }),
    ]);

    const byName = await request(app)
      .get("/events/search?name=jazz")
      .set("Cookie", userCookie);
    expect(byName.body.events.map((event) => event.name)).toEqual([
      "Summer Jazz Night",
    ]);

    const byEventCode = await request(app)
      .get("/events/search?name=film-002")
      .set("Cookie", userCookie);
    expect(byEventCode.body.events.map((event) => event.name)).toEqual([
      "Indie Film",
    ]);

    const byVenueAndCategory = await request(app)
      .get("/events/search?venue=cinema&category=theatre")
      .set("Cookie", userCookie);
    expect(byVenueAndCategory.body.events.map((event) => event.name)).toEqual([
      "Indie Film",
    ]);

    const from = new Date(Date.now() + 15 * 86400000).toISOString().slice(0, 10);
    const to = new Date(Date.now() + 25 * 86400000).toISOString().slice(0, 10);
    const byRange = await request(app)
      .get(`/events/search?startDate=${from}&endDate=${to}&minPrice=15&maxPrice=25`)
      .set("Cookie", userCookie);
    expect(byRange.body.events.map((event) => event.name)).toEqual([
      "Indie Film",
    ]);
  });

  test("admin can update and delete events; regular users cannot update them", async () => {
    const event = await Event.create(eventRecord());

    const forbidden = await request(app)
      .put(`/events/${event.id}`)
      .set("Cookie", userCookie)
      .send({ eventName: "Updated Jazz" });
    expect(forbidden.status).toBe(403);

    const updated = await request(app)
      .put(`/events/${event.id}`)
      .set("Cookie", adminCookie)
      .send({ eventName: "Updated Jazz" });
    expect(updated.status).toBe(200);
    expect(updated.body.event.name).toBe("Updated Jazz");

    const deleted = await request(app)
      .delete(`/events/${event.id}`)
      .set("Cookie", adminCookie);
    expect(deleted.status).toBe(200);
    expect(await Event.findById(event.id)).toBeNull();
  });
});
