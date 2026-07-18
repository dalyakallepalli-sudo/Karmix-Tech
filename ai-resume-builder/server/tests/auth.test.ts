import request from "supertest";
import app from "../src/app";
import { useTestDatabase } from "./setup";

useTestDatabase();

describe("Auth API", () => {
  const validUser = {
    fullName: "Jane Doe",
    email: "jane@example.com",
    password: "supersecret123",
  };

  describe("POST /api/auth/register", () => {
    it("registers a new user and returns a token", async () => {
      const res = await request(app).post("/api/auth/register").send(validUser);
      expect(res.status).toBe(201);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.email).toBe(validUser.email);
      expect(res.body.user.password).toBeUndefined();
    });

    it("rejects a duplicate email with 409", async () => {
      await request(app).post("/api/auth/register").send(validUser);
      const res = await request(app).post("/api/auth/register").send(validUser);
      expect(res.status).toBe(409);
    });

    it("rejects an invalid payload with 422", async () => {
      const res = await request(app)
        .post("/api/auth/register")
        .send({ fullName: "A", email: "not-an-email", password: "short" });
      expect(res.status).toBe(422);
    });
  });

  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      await request(app).post("/api/auth/register").send(validUser);
    });

    it("logs in with correct credentials", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: validUser.email,
        password: validUser.password,
      });
      expect(res.status).toBe(200);
      expect(res.body.token).toBeDefined();
    });

    it("rejects incorrect password with 401", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: validUser.email,
        password: "wrongpassword",
      });
      expect(res.status).toBe(401);
    });

    it("rejects a non-existent email with 401", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "nobody@example.com",
        password: "whatever123",
      });
      expect(res.status).toBe(401);
    });
  });

  describe("GET /api/auth/me", () => {
    it("returns 401 without a token", async () => {
      const res = await request(app).get("/api/auth/me");
      expect(res.status).toBe(401);
    });

    it("returns the current user with a valid token", async () => {
      const registerRes = await request(app).post("/api/auth/register").send(validUser);
      const token = registerRes.body.token;

      const res = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${token}`);
      expect(res.status).toBe(200);
      expect(res.body.user.email).toBe(validUser.email);
    });
  });

  describe("POST /api/auth/forgot-password", () => {
    it("returns a generic success message even for unknown emails", async () => {
      const res = await request(app).post("/api/auth/forgot-password").send({ email: "ghost@example.com" });
      expect(res.status).toBe(200);
      expect(res.body.message).toMatch(/reset link/i);
    });
  });
});
