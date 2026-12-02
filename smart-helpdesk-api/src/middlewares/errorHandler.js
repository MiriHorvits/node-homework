import { AppError } from '../utils/AppError.js';

/**
 * errorHandler — Global Error Middleware.
 *
 * כל שגיאה באפליקציה (AppError, שגיאת Zod, או שגיאה לא צפויה) מגיעה לכאן
 * ומתורגמת לתגובת JSON אחידה:
 *   { error: { status, code, message, details } }
 *
 * Express מזהה middleware כזה בזכות ארבעת הארגומנטים (err, req, res, next).
 * החתימה חייבת להישאר בת 4 ארגומנטים גם אם next לא בשימוש ישיר.
 */
export function errorHandler(err, req, res, next) {
  // 1. שגיאה עסקית מוכרת — משתמשים בשדות שקבענו ב-AppError.
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        status: err.statusCode,
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
  }

  // 2. שגיאה לא צפויה — לא חושפים פרטים פנימיים ללקוח, אבל רושמים ללוג.
  console.error('Unhandled error:', err);

  return res.status(500).json({
    error: {
      status: 500,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'אירעה שגיאה בלתי צפויה בשרת',
      details: null,
    },
  });
}

/**
 * notFoundHandler — טיפול בניתוב לא קיים (404 כללי).
 *
 * ממוקם אחרי כל ה-routes: אם בקשה הגיעה לכאן — אף route לא תפס אותה.
 * מעבירים AppError ל-errorHandler כדי לשמור על תגובה אחידה.
 */
export function notFoundHandler(req, res, next) {
  next(
    new AppError(
      404,
      'ROUTE_NOT_FOUND',
      `הנתיב ${req.method} ${req.originalUrl} לא נמצא`,
    ),
  );
}
