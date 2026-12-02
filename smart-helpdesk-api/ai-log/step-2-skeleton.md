# שלב 2 — שלד הפרויקט, AppError ו-errorHandler

## מטרה
להקים את תשתית השרת: אפליקציית Express שרצה, מחלקת שגיאה עסקית, ומטפל שגיאות מרכזי שמחזיר תגובת JSON אחידה — לפני שמתחילים לבנות ישויות.

## מה נעשה
1. **`src/utils/AppError.js`** — מחלקה שיורשת מ-`Error`, נושאת `statusCode`, `code`, `details`. מאפשרת ל-service לזרוק שגיאה עם משמעות עסקית.
2. **`src/middlewares/errorHandler.js`** — שני middleware:
   - `errorHandler` (4 ארגומנטים) — תופס כל שגיאה ומתרגם ל-JSON אחיד. שגיאה לא צפויה → 500 בלי לחשוף פרטים פנימיים.
   - `notFoundHandler` — מחזיר 404 כללי לנתיב לא קיים.
3. **`src/app.js`** — בונה את אפליקציית Express: `express.json()`, 404, errorHandler. **לא מאזין לפורט** (הפרדה מ-server.js). חיבור הראוטים ייעשה בשלב 3.
4. **`src/server.js`** — מייבא את `app` וקורא ל-`app.listen(PORT)`. קורא `PORT` מ-`.env`.
5. **`.env`** — נוצר מקומית עם `PORT=3000` (לא נכנס ל-git).

## קבצים שנוצרו
- `src/utils/AppError.js`
- `src/middlewares/errorHandler.js`
- `src/app.js`
- `src/server.js`
- `.env`

## החלטות ארכיטקטוניות
- **הפרדת app/server:** `app.js` מחזיר את האפליקציה בלי `listen`; `server.js` מפעיל אותה. מאפשר בדיקות בלי פורט אמיתי.
- **סדר middleware ב-app.js:** `json` → routes (בשלב 3) → `notFoundHandler` → `errorHandler`. ה-errorHandler חייב להיות אחרון.
- **אין try/catch בקונטרולרים:** Express 5 תופס אוטומטית שגיאות מ-async handlers ומעביר ל-errorHandler.

## בדיקה שבוצעה
- הרצת `node src/server.js` → השרת עלה על פורט 3000.
- `GET /nope` → החזיר:
  ```json
  {"error":{"status":404,"code":"ROUTE_NOT_FOUND","message":"הנתיב GET /nope לא נמצא","details":null}}
  ```
  כלומר ה-404 מגיע דרך ה-errorHandler ומחזיר JSON אחיד.
