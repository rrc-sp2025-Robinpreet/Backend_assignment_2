import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { Express } from "express";
import express from "express";
import ticketRoutes from "../src/api/v1/routes/ticketRoutes";
import { tickets } from "../src/data/tickets.data";

let app: Express;

describe("ticketRoutes", () => {
  beforeEach(() => {
    // Create a fresh Express app for each test
    app = express();
    app.use(express.json());
    app.use("/api/v1", ticketRoutes);

    // Clear tickets before each test
    tickets.length = 0;
  });

  describe("POST /api/v1/tickets", () => {
    it("should create a new ticket", async () => {
      const response = await request(app)
        .post("/api/v1/tickets")
        .send({
          title: "New Ticket",
          description: "Test Description",
          priority: "high"
        });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("id");
      expect(response.body.title).toBe("New Ticket");
      expect(response.body).toHaveProperty("urgency");
    });
  });

  describe("GET /api/v1/tickets", () => {
    it("should return all tickets", async () => {
      // Create some tickets first
      await request(app).post("/api/v1/tickets").send({
        title: "Ticket 1",
        description: "Desc 1",
        priority: "low"
      });

      const response = await request(app).get("/api/v1/tickets");

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it("should return empty array when no tickets exist", async () => {
      const response = await request(app).get("/api/v1/tickets");

      expect(response.status).toBe(200);
      expect(response.body).toEqual([]);
    });
  });

  describe("GET /api/v1/tickets/:id", () => {
    it("should get a ticket by id", async () => {
      // Create a ticket first
      const createRes = await request(app).post("/api/v1/tickets").send({
        title: "Find Me",
        description: "Test",
        priority: "medium"
      });

      const ticketId = createRes.body.id;

      const response = await request(app).get(`/api/v1/tickets/${ticketId}`);

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(ticketId);
      expect(response.body.title).toBe("Find Me");
    });

    it("should return 404 if ticket not found", async () => {
      const response = await request(app).get("/api/v1/tickets/999");

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Ticket not found");
    });
  });

  describe("PUT /api/v1/tickets/:id", () => {
    it("should update a ticket", async () => {
      // Create a ticket first
      const createRes = await request(app).post("/api/v1/tickets").send({
        title: "Original Title",
        description: "Original Desc",
        priority: "low"
      });

      const ticketId = createRes.body.id;

      const response = await request(app)
        .put(`/api/v1/tickets/${ticketId}`)
        .send({ status: "resolved" });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe("resolved");
      expect(response.body.title).toBe("Original Title");
    });

    it("should return 404 if ticket not found", async () => {
      const response = await request(app)
        .put("/api/v1/tickets/999")
        .send({ status: "resolved" });

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Ticket not found");
    });
  });

  describe("DELETE /api/v1/tickets/:id", () => {
    it("should delete a ticket", async () => {
      // Create a ticket first
      const createRes = await request(app).post("/api/v1/tickets").send({
        title: "Delete Me",
        description: "Test",
        priority: "low"
      });

      const ticketId = createRes.body.id;

      const response = await request(app).delete(`/api/v1/tickets/${ticketId}`);

      expect(response.status).toBe(204);

      // Verify it's deleted
      const getRes = await request(app).get(`/api/v1/tickets/${ticketId}`);
      expect(getRes.status).toBe(404);
    });

    it("should return 404 if ticket not found", async () => {
      const response = await request(app).delete("/api/v1/tickets/999");

      expect(response.status).toBe(404);
      expect(response.body.message).toBe("Ticket not found");
    });
  });
});
