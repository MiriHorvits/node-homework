import { z } from 'zod';

/**
 * categories.schema.js — סכמות Zod לוולידציית מבנה עבור קטגוריות.
 *
 * סכמה נפרדת ליצירה (POST) ולעדכון (PUT).
 * כאן בודקים *מבנה* בלבד (טיפוסים, אורכים) — לא קיום במערכת (זו ולידציה עסקית ב-service).
 */

// שדות משותפים, כדי לא לכפול.
const nameField = z
  .string({ message: 'name חייב להיות מחרוזת' })
  .min(2, 'name חייב להכיל לפחות 2 תווים')
  .max(50, 'name יכול להכיל עד 50 תווים');

const descriptionField = z
  .string({ message: 'description חייב להיות מחרוזת' })
  .max(200, 'description יכול להכיל עד 200 תווים');

// POST /categories — name חובה, description אופציונלי.
export const createCategorySchema = z
  .object({
    name: nameField,
    description: descriptionField.optional(),
  })
  .strict(); // דוחה שדות לא מוכרים (מונע mass-assignment)

// PUT /categories/:id — כל השדות אופציונליים, אבל לפחות אחד חייב להישלח.
export const updateCategorySchema = z
  .object({
    name: nameField.optional(),
    description: descriptionField.optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'יש לשלוח לפחות שדה אחד לעדכון',
  });
