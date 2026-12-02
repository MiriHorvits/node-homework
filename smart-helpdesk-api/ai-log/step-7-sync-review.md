# שלב 7 — תרגיל בדיקת סנכרון + ביקורת קוד

## מטרה
להוכיח שכל שינוי בסכמת Zod מלווה בסנכרון אוטומטי של ה-Swagger (לפי החוק ב-CLAUDE.md), ולבצע ביקורת ארכיטקטונית סופית.

## תרגיל הסנכרון
1. הוספת שדה אופציונלי לסכמת יצירת פנייה (`src/schemas/tickets.schema.js`):
   ```js
   reporterEmail: z.email('reporterEmail חייב להיות כתובת אימייל תקינה').optional(),
   ```
   (הערה: ב-Zod 4 ה-API המומלץ הוא `z.email()` ולא `z.string().email()` ה-deprecated.)
2. סנכרון `src/docs/openapi.json` — הוספת `reporterEmail` ל-`CreateTicket` עם `"format": "email"` ותיאור.

## תוצאות הבדיקה
- `reporterEmail` תקין (`user@example.com`) → 201.
- `reporterEmail` לא תקין (`not-an-email`) → 400 עם `VALIDATION_ERROR` ופרט השדה.
- `reporterEmail` חסר → 201 (אופציונלי).
- ה-Swagger (`swagger-ui-init.js`) מכיל את `reporterEmail` — הסנכרון עבד.

## ביקורת קוד — תשובות לשתי שאלות המשימה

### שאלה 1: האם קיים חוסר התאמה בין חוקי ה-Zod ל-openapi.json?
**לא.** נבדק תכנותית: השווינו את קבוצת השדות בכל סכמת Zod מול הסכימה המתאימה ב-openapi.json:
- createCategorySchema ↔ CreateCategory — תואם (description, name).
- updateCategorySchema ↔ UpdateCategory — תואם (description, name).
- createTicketSchema ↔ CreateTicket — תואם (categoryId, description, priority, reporterEmail, title).
- updateTicketSchema ↔ UpdateTicket — תואם (categoryId, description, priority, status, title).
- כמו כן: `enum` של priority/status, `minLength`, `additionalProperties:false` (strict), `minProperties:1` (refine) — כולם מיוצגים.

### שאלה 2: האם נשארה לוגיקה עסקית בקונטרולרים, או ולידציית מבנה ב-Services?
**לא.**
- **קונטרולרים:** אין `try { }` (רק המילה בהערות), אין `AppError`, אין גישה ל-Repository. הם רק קוראים ל-service ושולחים תגובה.
- **Services:** אין zod, אין `.parse/.safeParse`, אין `.min/.max/enum`. ולידציית מבנה נמצאת אך ורק ב-schemas/Zod. ה-services מבצעים אך ורק ולידציה *עסקית* (קיום קטגוריה, חסימת מחיקת קטגוריה בשימוש).

## קבצים ששונו
- `src/schemas/tickets.schema.js` (הוספת reporterEmail)
- `src/docs/openapi.json` (סנכרון reporterEmail)
