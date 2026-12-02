/**
 * AppError — שגיאת אפליקציה בעלת משמעות עסקית.
 *
 * בניגוד ל-Error רגיל שמכיל רק message, כאן נושאים גם:
 *  - statusCode: קוד סטטוס ה-HTTP שיוחזר ללקוח (למשל 404, 400, 409).
 *  - code:        מחרוזת מזהה יציבה לצורך טיפול בצד הלקוח (למשל CATEGORY_NOT_FOUND).
 *  - details:     מידע נוסף אופציונלי (למשל רשימת שגיאות ולידציה).
 *
 * ה-errorHandler המרכזי יידע לזהות מחלקה זו ולהחזיר תגובת שגיאה מתאימה.
 */
export class AppError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);

    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;

    // שומר על stack trace נקי שמתחיל מהמקום שבו זרקו את השגיאה.
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, AppError);
    }
  }
}
