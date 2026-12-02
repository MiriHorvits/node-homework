# שלב 5 — סכמות Zod, middleware validate.js וחיבור ל-routes ול-errorHandler

## מטרה
להוסיף ולידציית מבנה בגבול השרת באמצעות Zod, ולהבטיח שכל קלט לא תקין נדחה ב-400 לפני שהוא מגיע ל-controller.

## מה נעשה
1. **`src/schemas/categories.schema.js`**
   - `createCategorySchema`: `name` חובה (2–50 תווים), `description` אופציונלי (עד 200).
   - `updateCategorySchema`: כל השדות אופציונליים + `refine` שמחייב לפחות שדה אחד.
   - `.strict()` — דוחה שדות לא מוכרים (מונע mass-assignment).
2. **`src/schemas/tickets.schema.js`**
   - `createTicketSchema`: `title` (≥3), `description` (≥10), `categoryId` (לא ריק), `priority` enum עם ברירת מחדל `medium`. `.strict()` — `status` לא יכול להיקבע על ידי הלקוח ביצירה.
   - `updateTicketSchema`: כל השדות אופציונליים כולל `status` (open/in_progress/resolved) + `refine` שמחייב לפחות שדה אחד.
3. **`src/middlewares/validate.js`**
   - middleware גנרי: `validate(schema)` מחזיר middleware שמאמת את `req.body` מול הסכמה.
   - תקין → מחליף את `req.body` בערך המפוענח (כולל ברירות מחדל Zod) ומעביר הלאה.
   - לא תקין → מעביר `AppError(400, 'VALIDATION_ERROR', ..., details)` ל-errorHandler.
4. **חיבור ל-routes:**
   - `POST /categories` → `validate(createCategorySchema)`
   - `PUT /categories/:id` → `validate(updateCategorySchema)`
   - `POST /tickets` → `validate(createTicketSchema)`
   - `PUT /tickets/:id` → `validate(updateTicketSchema)`

## קבצים שנוצרו/שונו
- `src/schemas/categories.schema.js`
- `src/schemas/tickets.schema.js`
- `src/middlewares/validate.js`
- `src/routes/categories.routes.js` (שונה)
- `src/routes/tickets.routes.js` (שונה)

## העיקרון
- **הפרדה Zod ↔ Service:** Zod בודק **מבנה** בלבד (טיפוסים, אורכים, enums). קיום הקטגוריה בפועל נשאר ב-service (שלב 4).
- **שכבת ה-errorHandler לא שונתה:** ה-`validate` פשוט זורק `AppError` בצורה התקנית, וה-errorHandler הקיים כבר יודע לטפל בו ולהחזיר JSON אחיד עם `details`.

## בדיקה שבוצעה (כל המקרים עברו)
- name קצר / description קצר מדי / priority לא חוקי → 400 עם `VALIDATION_ERROR` ופירוט השדה הבעייתי.
- שדה לא מוכר (`strict`) → 400 (`Unrecognized key`).
- ניסיון לקבוע `status` ביצירה → 400 (strict).
- PUT עם גוף ריק → 400 ("יש לשלוח לפחות שדה אחד").
- POST תקין ללא priority → 201, עם `priority: medium` ו-`status: open` שנקבעו בשרת.
- PUT עם status חוקי → 200.
