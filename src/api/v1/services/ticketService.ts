import { tickets } from "../../../data/tickets.data";
import { Ticket } from "../../../data/ticket.model";



const PRIORITY_BASE: Record<Ticket["priority"], number> = {
  critical: 50,
  high: 30,
  medium: 20,
  low: 10
};

export function calculateUrgency(ticket: Ticket) {
  if (ticket.status === "resolved") {
    return { score: 31, level: "RESOLVED" };
  }

  const ageInDays = Math.floor(
    (Date.now() - ticket.createdAt.getTime()) / (1000 * 60 * 60 * 24)
  );

  const score = PRIORITY_BASE[ticket.priority] + ageInDays * 5;

  let level = "LOW";
  if (score >= 80) level = "CRITICAL";
  else if (score >= 60) level = "HIGH";
  else if (score >= 40) level = "MEDIUM";

  return { score, level };
}

export function createTicket(data: Partial<Ticket>): Ticket {
  const ticket: Ticket = {
    id: tickets.length + 1,
    title: data.title!,
    description: data.description!,
    priority: data.priority!,
    status: "open",
    createdAt: new Date()
  };

  tickets.push(ticket);
  return ticket;
}

export function getAllTickets(): Ticket[] {
  return tickets;
}

export function getTicketById(id: number): Ticket | undefined {
  return tickets.find(t => t.id === id);
}

export function updateTicket(
  id: number,
  updates: Partial<Ticket>
): Ticket | null {
  const ticket = getTicketById(id);
  if (!ticket) return null;

  Object.assign(ticket, updates);
  return ticket;
}

export function deleteTicket(id: number): boolean {
  const index = tickets.findIndex(t => t.id === id);
  if (index === -1) return false;

  tickets.splice(index, 1);
  return true;
}
