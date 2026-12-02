import { Router } from 'express';
import * as ticketsController from '../controllers/tickets.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createTicketSchema,
  updateTicketSchema,
} from '../schemas/tickets.schema.js';

/**
 * tickets.routes.js — מיפוי נתיבי HTTP לפעולות ה-controller.
 * (middleware הוולידציה של Zod יתווסף בשלב 5.)
 */
const router = Router();

router.get('/', ticketsController.getTickets);
router.get('/:id', ticketsController.getTicket);
router.post('/', validate(createTicketSchema), ticketsController.createTicket);
router.put('/:id', validate(updateTicketSchema), ticketsController.updateTicket);
router.delete('/:id', ticketsController.deleteTicket);

export default router;
