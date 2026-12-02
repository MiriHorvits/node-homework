# שלב 6 — Swagger (openapi.json) + swagger-ui-express ב-/api-docs

## מטרה
לתעד את כל ה-API בפורמט OpenAPI 3, ולהציג אותו ב-Swagger UI בכתובת `/api-docs`, כשהוא מסונכרן עם ה-routes וסכמות ה-Zod.

## מה נעשה
1. **`src/docs/openapi.json`**
   - OpenAPI 3.0.3, עם `info`, `servers` (localhost:3000) ו-`tags` (Categories, Tickets).
   - **paths מלאים** לכל חמשת הנתיבים של כל ישות:
     - Categories: GET /, POST /, GET /{id}, PUT /{id}, DELETE /{id}.
     - Tickets: GET /, POST /, GET /{id}, PUT /{id}, DELETE /{id}.
   - כל path מתעד: שדות הבקשה (requestBody), תגובות 200/201/204, ותשובות שגיאה 400/404/409 בהתאם.
   - **components/schemas:** Category, CreateCategory, UpdateCategory, Ticket, CreateTicket, UpdateTicket, ErrorResponse.
   - שדות ה-Zod באים לידי ביטוי ב-JSON Schema: `minLength`, `maxLength`, `enum` (priority / status), `additionalProperties: false` (מקביל ל-`.strict()`), `minProperties: 1` (מקביל ל-`refine` "לפחות שדה אחד").
2. **`src/app.js`** (עודכן)
   - טעינת `openapi.json` פעם אחת בעלייה (`readFileSync`).
   - `app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument))`.

## קבצים שנוצרו/שונו
- `src/docs/openapi.json`
- `src/app.js` (שונה — הוספת Swagger)

## סנכרון Zod ↔ OpenAPI (הכלל מ-CLAUDE.md)
| Zod | OpenAPI |
|-----|---------|
| `z.string().min(3)` | `"type":"string","minLength":3` |
| `z.enum([...])` | `"enum":[...]` |
| `.strict()` | `"additionalProperties": false` |
| `refine(... > 0)` | `"minProperties": 1` |
| `priority` ברירת מחדל | `"default":"medium"` |

## בדיקה שבוצעה
- `GET /api-docs` → 200, עמוד Swagger UI נטען ("Swagger UI" נוכח ב-HTML).
- `swagger-ui-init.js` מכיל את הכותרת "Smart Helpdesk API" ואת הנתיב `/api/tickets`.
- ה-endpoints הרגילים (`GET /api/tickets`) ממשיכים לעבוד כרגיל.
