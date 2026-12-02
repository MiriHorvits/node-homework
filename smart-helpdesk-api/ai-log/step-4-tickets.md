# שלב 4 — שכבות tickets + ולידציה עסקית מול categories

## מטרה
לממש את כל שכבות ה-CRUD עבור פניות (tickets), כולל הוולידציה העסקית חוצת-הישויות: בדיקת קיום קטגוריה, ומניעת מחיקת קטגוריה שיש לה פניות.

## מה נעשה
1. **`src/repositories/tickets.repository.js`**
   - מערך בזיכרון התחלתי (פנייה דוגמה אחת).
   - החוזה: `findAll`, `findById`, `create`, `update`, `remove` — כולם async.
   - תוספת `findByCategoryId(categoryId)` — לשימוש ה-service של categories (בדיקת "קטגוריה בשימוש").
   - `create` קובע ברירת מחדל `priority: 'medium'` ו-`status: 'open'`, ומייצר `createdAt`.
2. **`src/services/tickets.service.js`**
   - `assertCategoryExists` — ולידציה עסקית: ה-`categoryId` חייב להצביע על קטגוריה קיימת, אחרת 404.
   - `createTicket` — דורש קטגוריה קיימת, ומקבע `status: 'open'` בשרת (לא מהלקוח).
   - `updateTicket` — דורש שהפנייה קיימת, ואם מעדכנים `categoryId` — גם הקטגוריה החדשה חייבת להתקיים.
3. **`src/services/categories.service.js`** (עודכן)
   - `deleteCategory` — חוסם מחיקה אם קיימות פניות משויכות (409 `CATEGORY_IN_USE`).
4. **`src/controllers/tickets.controller.js`** — תיווך HTTP ללא try/catch.
5. **`src/routes/tickets.routes.js`** — חמישה נתיבים תחת `/api/tickets`.
6. **חיבור ל-`app.js`** — `app.use('/api/tickets', ticketsRoutes)`.

## קבצים שנוצרו/שונו
- `src/repositories/tickets.repository.js`
- `src/services/tickets.service.js`
- `src/services/categories.service.js` (שונה — חסימת מחיקה)
- `src/controllers/tickets.controller.js`
- `src/routes/tickets.routes.js`
- `src/app.js` (שונה — חיבור הראוטים)

## העיקרון שהודגם
- **ולידציה עסקית ב-service, לא ב-Zod:** האם הקטגוריה *קיימת בפועל* תלוי בנתונים — לכן זה שייך ל-service. Zod ידע לבדוק ש-`categoryId` הוא *מחרוזת לא ריקה* (שלב 5), אבל לא אם היא קיימת.
- **החוזה של ה-repository נשמר:** ה-service קורא ל-`ticketsRepository.findByCategoryId(...)` — לא ניגש למערך ישירות.

## בדיקה שבוצעה
- `GET /api/tickets` → מחזיר את מערך הפניות.
- `POST /api/tickets` עם קטגוריה קיימת (2) → 201, `status: 'open'` אוטומטי.
- `POST /api/tickets` עם קטגוריה לא קיימת (999) → 404 `CATEGORY_NOT_FOUND`.
- `DELETE /api/categories/1` (יש לה פנייה) → 409 `CATEGORY_IN_USE`.
- `DELETE` של קטגוריה ריקה → 204.
