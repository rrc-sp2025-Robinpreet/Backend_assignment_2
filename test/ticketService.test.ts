import { describe, it, expect, beforeEach } from "vitest";
import {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  calculateUrgency
} from "../src/api/v1/services/ticketService";
import { tickets } from "../src/data/tickets.data";

describe("ticketService", () => {
  beforeEach(() => {
    // Clear tickets before each test
    tickets.length = 0;
  });

  describe("createTicket", () => {
    it("should create a new ticket", () => {
      const ticket = createTicket({
        title: "Test Ticket",
        description: "Test Description",
        priority: "high"
      });

      expect(ticket).toHaveProperty("id");
      expect(ticket.title).toBe("Test Ticket");
      expect(ticket.description).toBe("Test Description");
      expect(ticket.priority).toBe("high");
      expect(ticket.status).toBe("open");
    });
  });

  describe("getAllTickets", () => {
    it("should return all tickets", () => {
      createTicket({
        title: "Ticket 1",
        description: "Desc 1",
        priority: "low"
      });
      createTicket({
        title: "Ticket 2",
        description: "Desc 2",
        priority: "high"
      });

      const allTickets = getAllTickets();
      expect(allTickets).toHaveLength(2);
    });

    it("should return empty array when no tickets exist", () => {
      const allTickets = getAllTickets();
      expect(allTickets).toHaveLength(0);
    });
  });

  describe("getTicketById", () => {
    it("should get a ticket by id", () => {
      const created = createTicket({
        title: "Find Me",
        description: "Test",
        priority: "medium"
      });

      const found = getTicketById(created.id);
      expect(found).toEqual(created);
    });

    it("should return undefined if ticket not found", () => {
      const found = getTicketById(999);
      expect(found).toBeUndefined();
    });
  });

  describe("updateTicket", () => {
    it("should update an existing ticket", () => {
      const created = createTicket({
        title: "Original",
        description: "Original Desc",
        priority: "low"
      });

      const updated = updateTicket(created.id, { status: "resolved" });
      expect(updated?.status).toBe("resolved");
      expect(updated?.title).toBe("Original");
    });

    it("should return null if ticket not found", () => {
      const updated = updateTicket(999, { status: "resolved" });
      expect(updated).toBeNull();
    });
  });

  describe("deleteTicket", () => {
    it("should delete an existing ticket", () => {
      const created = createTicket({
        title: "Delete Me",
        description: "Test",
        priority: "low"
      });

      const deleted = deleteTicket(created.id);
      expect(deleted).toBe(true);
      expect(getTicketById(created.id)).toBeUndefined();
    });

    it("should return false if ticket not found", () => {
      const deleted = deleteTicket(999);
      expect(deleted).toBe(false);
    });
  });

  describe("calculateUrgency", () => {
    it("should return RESOLVED for resolved tickets", () => {
      const ticket = createTicket({
        title: "Test",
        description: "Test",
        priority: "critical"
      });
      ticket.status = "resolved";

      const urgency = calculateUrgency(ticket);
      expect(urgency.level).toBe("RESOLVED");
      expect(urgency.score).toBe(0);
    });

    it("should calculate urgency score for open tickets", () => {
      const ticket = createTicket({
        title: "Test",
        description: "Test",
        priority: "high"
      });

      const urgency = calculateUrgency(ticket);
      expect(urgency.score).toBeGreaterThanOrEqual(30);
      expect(["LOW", "MEDIUM", "HIGH", "CRITICAL"]).toContain(urgency.level);
    });
  });
});
