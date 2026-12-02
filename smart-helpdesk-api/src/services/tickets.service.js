import * as ticketsRepository from '../repositories/tickets.repository.js';
import * as categoriesRepository from '../repositories/categories.repository.js';
import { AppError } from '../utils/AppError.js';

/**
 * tickets.service.js — הלוגיקה העסקית עבור פניות.
 *
 * כאן גם הוולידציה *העסקית* (לא המבנית — זו של Zod):
 *  - בעת יצירה/עדכון: ה-categoryId חייב להצביע על קטגוריה קיימת בפועל.
 */

/**
 * בודק שהקטגוריה קיימת, אחרת זורק 404.
 * זו ולידציה עסקית חוצת-ישויות — ולכן מקומה ב-service, לא ב-Zod.
 */
async function assertCategoryExists(categoryId) {
  const category = await categoriesRepository.findById(categoryId);
  if (!category) {
    throw new AppError(
      404,
      'CATEGORY_NOT_FOUND',
      `הקטגוריה עם מזהה ${categoryId} לא נמצאה`,
    );
  }
}

export async function getAllTickets() {
  return ticketsRepository.findAll();
}

export async function getTicketById(id) {
  const ticket = await ticketsRepository.findById(id);
  if (!ticket) {
    throw new AppError(404, 'TICKET_NOT_FOUND', `הפנייה עם מזהה ${id} לא נמצאה`);
  }
  return ticket;
}

export async function createTicket(data) {
  // ולידציה עסקית: הקטגוריה חייבת להתקיים.
  await assertCategoryExists(data.categoryId);

  // הסטטוס ההתחלתי נקבע כאן בשרת (לא מגיע מהלקוח) — תמיד open.
  return ticketsRepository.create({
    ...data,
    status: 'open',
  });
}

export async function updateTicket(id, data) {
  // הפנייה חייבת להתקיים.
  await getTicketById(id);

  // אם מעדכנים את הקטגוריה — הקטגוריה החדשה חייבת להתקיים.
  if (data.categoryId !== undefined) {
    await assertCategoryExists(data.categoryId);
  }

  return ticketsRepository.update(id, data);
}

export async function deleteTicket(id) {
  await getTicketById(id);
  return ticketsRepository.remove(id);
}
