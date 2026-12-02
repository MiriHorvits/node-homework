# שלב 3 — שכבות categories (repository, service, controller, routes)

## מטרה
לממש את כל שכבות ה-CRUD עבור ישות הקטגוריות (categories), ולהדגים את זרימת השכבות המלאה: route → controller → service → repository.

## מה נעשה
1. **`src/repositories/categories.repository.js`**
   - מערך בזיכרון התחלתי (2 קטגוריות דוגמה).
   - החוזה הקבוע: `findAll`, `findById`, `create`, `update`, `remove` — **כולם async** (גם שהם על מערך), כדי לאפשר החלפה עתידית במסד נתונים בלי לגעת בשכבות שמעל.
   - מונה `nextId` ליצירת מזהים ייחודיים.
2. **`src/services/categories.service.js`**
   - לוגיקה עסקית: `getAllCategories`, `getCategoryById`, `createCategory`, `updateCategory`, `deleteCategory`.
   - זורק `AppError(404, ...)` כשלא נמצאה קטגוריה.
3. **`src/controllers/categories.controller.js`**
   - תיווך HTTP: קורא מ-`req`, קורא ל-service, שולח תגובה.
   - **ללא `try/catch`** — שגיאות עוברות אוטומטית ל-errorHandler (Express 5).
   - `create` מחזיר 201, `delete` מחזיר 204.
4. **`src/routes/categories.routes.js`**
   - חמישה נתיבים: GET /, GET /:id, POST /, PUT /:id, DELETE /:id.
   - דק: רק מיפוי נתיב → handler.
5. **חיבור ל-`app.js`** — `app.use('/api/categories', categoriesRoutes)`.

## קבצים שנוצרו/שונו
- `src/repositories/categories.repository.js`
- `src/services/categories.service.js`
- `src/controllers/categories.controller.js`
- `src/routes/categories.routes.js`
- `src/app.js` (שונה — חיבור הראוטים)

## הערה
בדיקת "קטגוריה בשימוש" (יש לה פניות) לפני מחיקה — תתווסף בשלב 4, כשה-repository של tickets יהיה קיים (ולידציה עסקית חוצת-ישויות).

## בדיקה שבוצעה
כל פעולות ה-CRUD נבדקו מול השרת:
- `GET /api/categories` → מחזיר מערך תקין.
- `GET /api/categories/1` → מחזיר קטגוריה בודדת.
- `POST /api/categories` → מחזיר 201 עם הקטגוריה החדשה (עברית נשמרת נכון ב-UTF-8).
- `GET /api/categories/999` → 404 עם `CATEGORY_NOT_FOUND` דרך errorHandler.
- `PUT /api/categories/1` → מחזיר את הקטגוריה המעודכנת.
- `DELETE /api/categories/1` → מחזיר 204.
