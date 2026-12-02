import * as categoriesRepository from '../repositories/categories.repository.js';
import * as ticketsRepository from '../repositories/tickets.repository.js';
import { AppError } from '../utils/AppError.js';

/**
 * categories.service.js — הלוגיקה העסקית עבור קטגוריות.
 *
 * השכבה הזו מכירה רק את החוזה של ה-repository (findAll, findById...),
 * לא את מקור הנתונים עצמו. כאן גם מנהלים שגיאות עסקיות (למשל: לא נמצא).
 *
 * הערה: בדיקת "קטגוריה בשימוש" (יש לה פניות) תתווסף בשלב 4, כשה-repository
 * של tickets יהיה קיים. כרגע remove מוחק ישירות.
 */

export async function getAllCategories() {
  return categoriesRepository.findAll();
}

export async function getCategoryById(id) {
  const category = await categoriesRepository.findById(id);
  if (!category) {
    throw new AppError(404, 'CATEGORY_NOT_FOUND', `הקטגוריה עם מזהה ${id} לא נמצאה`);
  }
  return category;
}

export async function createCategory(data) {
  return categoriesRepository.create(data);
}

export async function updateCategory(id, data) {
  // מוודאים שהקטגוריה קיימת לפני עדכון (מחזיר 404 אם לא).
  await getCategoryById(id);
  return categoriesRepository.update(id, data);
}

export async function deleteCategory(id) {
  await getCategoryById(id);

  // ולידציה עסקית: אסור למחוק קטגוריה שעדיין משויכות אליה פניות.
  const relatedTickets = await ticketsRepository.findByCategoryId(id);
  if (relatedTickets.length > 0) {
    throw new AppError(
      409,
      'CATEGORY_IN_USE',
      `לא ניתן למחוק את הקטגוריה ${id} — קיימות ${relatedTickets.length} פניות המשויכות אליה`,
    );
  }

  return categoriesRepository.remove(id);
}
