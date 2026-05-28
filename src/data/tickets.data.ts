
import { Ticket } from "./ticket.model";

export const tickets: Ticket[] = [
  {
    id: 1,
    title: "LOW urgency test",
    description: "Testing LOW urgency",
    priority: "low",
    status: "open",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
  },

  {
    id: 2,
    title: "MEDIUM urgency test",
    description: "Testing MEDIUM urgency",
    priority: "medium",
    status: "open",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
  },

  {
    id: 3,
    title: "HIGH urgency test",
    description: "Testing HIGH urgency",
    priority: "high",
    status: "open",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },

  {
    id: 4,
    title: "CRITICAL urgency test",
    description: "Testing CRITICAL urgency",
    priority: "critical",
    status: "open",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },

  {
    id: 5,
    title: "Boundary HIGH test",
    description: "Boundary test",
    priority: "high",
    status: "open",
    createdAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000)
  }
];
