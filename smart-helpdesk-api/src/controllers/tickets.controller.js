import * as ticketsService from '../services/tickets.service.js';

/**
 * tickets.controller.js — תיווך HTTP עבור פניות.
 * ללא לוגיקה עסקית וללא try/catch (שגיאות עוברות ל-errorHandler).
 */

export async function getTickets(req, res) {
  const tickets = await ticketsService.getAllTickets();
  res.json(tickets);
}

export async function getTicket(req, res) {
  const ticket = await ticketsService.getTicketById(req.params.id);
  res.json(ticket);
}

export async function createTicket(req, res) {
  const ticket = await ticketsService.createTicket(req.body);
  res.status(201).json(ticket);
}

export async function updateTicket(req, res) {
  const ticket = await ticketsService.updateTicket(req.params.id, req.body);
  res.json(ticket);
}

export async function deleteTicket(req, res) {
  await ticketsService.deleteTicket(req.params.id);
  res.status(204).end();
}
