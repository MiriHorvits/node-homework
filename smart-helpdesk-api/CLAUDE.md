# CLAUDE.md — חוקי ארכיטקטורה לפרויקט Smart Helpdesk API

> קובץ זה מגדיר לעוזר ה-AI (ולכל מפתח) את חוקי הפרויקט. כל קוד חדש חייב לפעול לפיו.
> הקובץ הוא מקור האמת. אם כלל כאן מתנגש עם בקשה — עצור ושאל לפני ביצוע.

---

## 1. כללי יסוד
- עקוב אחר המבנה הקיים. אל תמציא תיקיות, ספריות או דפוסים חדשים ללא אישור.
- כל שינוי מהותי בארכיטקטורה מחייב עדכון של קובץ זה באותו שינוי.
- הפרויקט הוא **ESM** (`"type": "module"` ב-package.json). השתמש ב-`import`/`export`, לא ב-`require`.

## 2. מבנה השכבות (Layered Architecture)
הזרימה של כל בקשה, מלמעלה למטה, **חייבת** לעבור בשכבות אלה בסדר הזה:

```
request → routes → controller → service → repository → [data source]
                          ↑
                    middlewares (validate, errorHandler)
```

| שכבה | תיקייה | תפקיד | אסור לה |
|------|--------|--------|---------|
| routes | `src/routes/` | מיפוי נתיב HTTP → controller, וחיבור middlewares | לוגיקה עסקית, גישה לנתונים |
| controllers | `src/controllers/` | קבלת `req`, קריאה ל-service, שליחת תגובה | לוגיקה עסקית, גישה לנתונים, `try/catch` |
| services | `src/services/` | כל הלוגיקה העסקית | לגעת ב-`req`/`res`, לפנות ישירות למקור נתונים |
| repositories | `src/repositories/` | השכבה היחידה שמדברת עם מקור הנתונים | לוגיקה עסקית, ידיעת HTTP |
| schemas | `src/schemas/` | סכמות Zod לוולידציה | לוגיקה עסקית |
| middlewares | `src/middlewares/` | ולידציה, טיפול שגיאות | לוגיקה עסקית עמוקה |
| utils | `src/utils/` | עזרים (למשל `AppError`) | תלות בשכבות אחרות |
| docs | `src/docs/` | `openapi.json` | לוגיקה |

**כלל ברזל:** services מכירים רק את **החוזה** של ה-repository (`findAll()`, `findById(id)`, `create(data)`, `update(id, data)`, `remove(id)`) — לא את סוג מקור הנתונים. כל פונקציות ה-repository **חייבות** להיות `async`, גם כשהן עובדות מול מערך בזיכרון, כדי שנוכל להחליף מקור נתונים בעתיד בלי לשנות את שכבות ה-service וה-controller.

## 3. ולידציה — חובה בשכבת Zod, לא ב-Service
- **ולידציית מבנה (schema) שייכת אך ורק ל-Zod** ב-`src/schemas/`. אין לבצע בדיקות מבנה (סוגים, אורכים, enums) בתוך ה-service.
- כל גוף בקשה עובר דרך ה-middleware `validate.js` **לפני** ה-controller.
- סכמות נפרדות ליצירה (POST) ולעדכון (PUT) לכל ישות.
- **ולידציה עסקית** (למשל: האם ה-`categoryId` קיים בפועל, האם קטגוריה בשימוש) שייכת ל-**service**, ומחזירה `AppError`.

## 4. טיפול בשגיאות
- **אסור `try/catch` בקונטרולרים.** כל השגיאות (`AppError`, שגיאות Zod, שגיאות לא צפויות) נתפסות ב-Global Error Middleware (`src/middlewares/errorHandler.js`).
- כל שגיאה מוחזרת כ-JSON אחיד:
  ```json
  { "error": { "status": 400, "code": "VALIDATION_ERROR", "message": "...", "details": [...] } }
  ```
- ניתוב לא קיים → 404 כללי דרך אותו middleware.
- שגיאות מועברות לשכבה העליונה באמצעות `next(err)` (או זריקה ב-`async`, שנתפסת ב-Express 5).

## 5. סנכרון Swagger — חובה בכל שינוי
- קובץ `src/docs/openapi.json` **חייב להישאר מסונכרן** עם ה-routes ועם סכמות ה-Zod.
- **בכל שינוי** ב-`src/routes/` או ב-`src/schemas/` — חייב להתעדכן בהתאם גם `openapi.json` באותו שינוי (paths, שדות, ערכי enum, תשובות 400/404).
- ה-Swagger נגיש ב-`/api-docs` דרך `swagger-ui-express`.

## 6. קונפיגורציה וסודות
- קונפיגורציה (כמו `PORT`) נקראת **אך ורק** ממשתני סביבה (`.env`), לא מקודקדת בקוד.
- `.env` **אסור** ב-git (ב-`.gitignore`). מסופק `.env.example` כתבנית.

## 7. סגנון קוד
- שמות בעלי משמעות; פונקציות בפעלים (`getTicketById`, `createCategory`).
- קוד קריא ופשוט על פני קיצורים חכמים. טיפול מפורש במקרי קצה.
- תגובות אחידות: הצלחה מחזירה ישירות את המשאב/מערך; כישלון מחזיר מבנה השגיאה שבסעיף 4.

## 8. לפני יצירת קובץ או דפוס חדש
- חפש דוגמה קיימת בריפו ופעל לפיה.
- אם אין דוגמה — שאל לפני המצאה.
