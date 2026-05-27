import { Request, Response } from "express";
import {
  createTicket,
  getAllTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  calculateUrgency
} from "../services/ticketService";

export function createTicketController(req: Request, res: Response) {
  const ticket = createTicket(req.body);
  res.status(201).json({ ...ticket, urgency: calculateUrgency(ticket) });
}

export function getAllTicketsController(req: Request, res: Response) {
  const result = getAllTickets().map(ticket => ({
    ...ticket,
    urgency: calculateUrgency(ticket)
  }));

  res.status(200).json(result);
}

export function getTicketByIdController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const ticket = getTicketById(id);

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found" });
  }

  res.status(200).json({ ...ticket, urgency: calculateUrgency(ticket) });
}

export function updateTicketController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const ticket = updateTicket(id, req.body);

  if (!ticket) {
    return res.status(404).json({ message: "Ticket not found" });
  }

  res.status(200).json({ ...ticket, urgency: calculateUrgency(ticket) });
}

export function deleteTicketController(req: Request, res: Response) {
  const id = Number(req.params.id);
  const deleted = deleteTicket(id);

  if (!deleted) {
    return res.status(404).json({ message: "Ticket not found" });
  }

  res.status(204).send();
}
