import { z } from 'zod';

/**
 * tickets.schema.js — סכמות Zod לוולידציית מבנה עבור פניות.
 *
 * ולידציית מבנה בלבד. קיום הקטגוריה בפועל נבדק ב-service (ולידציה עסקית).
 * הסטטוס ההתחלתי (open) נקבע בשרת ולא מתקבל מהלקוח ביצירה.
 */

// POST /tickets
export const createTicketSchema = z
  .object({
    title: z
      .string({ message: 'title חייב להיות מחרוזת' })
      .min(3, 'title חייב להכיל לפחות 3 תווים'),
    description: z
      .string({ message: 'description חייב להיות מחרוזת' })
      .min(10, 'description חייב להכיל לפחות 10 תווים'),
    categoryId: z
      .string({ message: 'categoryId חייב להיות מחרוזת' })
      .min(1, 'categoryId לא יכול להיות ריק'),
    priority: z
      .enum(['low', 'medium', 'high'], {
        message: 'priority חייב להיות low, medium או high',
      })
      .default('medium'),
    reporterEmail: z
      .email('reporterEmail חייב להיות כתובת אימייל תקינה')
      .optional(),
  })
  .strict(); // דוחה שדות לא מוכרים — status לא יכול להיקבע על ידי הלקוח ביצירה

// PUT /tickets/:id — כל השדות אופציונליים, כולל status, אבל לפחות אחד חייב להישלח.
export const updateTicketSchema = z
  .object({
    title: z
      .string({ message: 'title חייב להיות מחרוזת' })
      .min(3, 'title חייב להכיל לפחות 3 תווים')
      .optional(),
    description: z
      .string({ message: 'description חייב להיות מחרוזת' })
      .min(10, 'description חייב להכיל לפחות 10 תווים')
      .optional(),
    categoryId: z
      .string({ message: 'categoryId חייב להיות מחרוזת' })
      .min(1, 'categoryId לא יכול להיות ריק')
      .optional(),
    priority: z
      .enum(['low', 'medium', 'high'], {
        message: 'priority חייב להיות low, medium או high',
      })
      .optional(),
    status: z
      .enum(['open', 'in_progress', 'resolved'], {
        message: 'status חייב להיות open, in_progress או resolved',
      })
      .optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'יש לשלוח לפחות שדה אחד לעדכון',
  });
