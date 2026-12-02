import { AppError } from '../utils/AppError.js';

/**
 * validate — middleware גנרי לוולידציית מבנה עם Zod.
 *
 * מקבל סכמת Zod ומחזיר middleware שמאמת את req.body מולה.
 * אם התקין: מחליף את req.body בערך המפוענח (עם ברירות מחדל Zod) ומעביר הלאה.
 * אם לא תקין: מעביר AppError(400, 'VALIDATION_ERROR', ...) ל-errorHandler,
 *             כך שהבקשה לא מגיעה ל-controller.
 */
export function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      // ממירים את שגיאות Zod למערך פרטים קריא.
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.') || '(root)',
        message: issue.message,
      }));

      return next(
        new AppError(400, 'VALIDATION_ERROR', 'קלט הבקשה אינו תקין', details),
      );
    }

    // שומרים את הערך המפוענח (כולל ברירות מחדל כגון priority) על req.body.
    req.body = result.data;
    next();
  };
}
