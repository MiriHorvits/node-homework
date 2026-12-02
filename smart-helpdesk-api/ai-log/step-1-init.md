# שלב 1 — אתחול הפרויקט וקובץ CLAUDE.md

## מטרה
להקים את השלד הראשוני של הפרויקט ולנסח את קובץ חוקי הארכיטקטורה (`CLAUDE.md`) שמגדיר לעוזר ה-AI את כללי השכבות, חובת הוולידציה ב-Zod וחובת סנכרון ה-Swagger.

## מה נעשה
1. יצירת תיקיית הפרויקט `smart-helpdesk-api` ואתחול ריפו git מקומי (ללא העלאה ל-GitHub).
2. יצירת `package.json` עם `"type": "module"` (ESM) וסקריפטים `start` ו-`dev`.
3. יצירת `.gitignore` שמחריג `node_modules/` ו-`.env` (כדי שסודות לא ייכנסו ל-git).
4. יצירת `.env.example` כתבנית למשתני סביבה (`PORT`).
5. ניסוח `CLAUDE.md` מקיף הכולל:
   - חוקי השכבות (routes → controllers → services → repositories).
   - חובת `async` בכל פונקציות ה-repository.
   - חובת ולידציית Zod בגבול הבקשה, והפרדת ולידציה עסקית ל-service.
   - איסור `try/catch` בקונטרולרים וטיפול שגיאות מרכזי.
   - חובת סנכרון `src/docs/openapi.json` בכל שינוי ב-routes/schemas.

## קבצים שנוצרו
- `package.json`
- `.gitignore`
- `.env.example`
- `CLAUDE.md`
- `ai-log/step-1-init.md` (קובץ זה)

## למה זה חשוב
קובץ `CLAUDE.md` הוא מקור האמת לכל שלבי העבודה הבאים. הוא מבטיח שכל קוד שנוסף בהמשך (על ידי AI או מפתח) עומד באותם כללים: ראוטים דקים, לוגיקה עסקית רק ב-service, ולידציית מבנה רק ב-Zod, ושגיאות מטופלות במקום אחד.

## בדיקה
- `package.json` תקין ותואם ESM.
- `.gitignore` מחריג את `node_modules/` ואת `.env`.
