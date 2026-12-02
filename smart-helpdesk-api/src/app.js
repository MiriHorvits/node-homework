import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import categoriesRoutes from './routes/categories.routes.js';
import ticketsRoutes from './routes/tickets.routes.js';

/**
 * app.js — מגדיר את אפליקציית ה-Express.
 *
 * חשוב: הקובץ הזה *לא* מאזין לאף פורט. הוא רק בונה ומחזיר את ה-app.
 * ההפעלה בפועל (listen) נעשית ב-server.js. ההפרדה מאפשרת בדיקות
 * בלי לפתוח פורט אמיתי, ומפרידה בין "מה האפליקציה" ל"איך מריצים אותה".
 */
const app = express();

// פרסור גוף הבקשה בפורמט JSON.
app.use(express.json());

// Swagger UI — תיעוד ה-API. הקובץ openapi.json נטען פעם אחת בעלייה.
const __dirname = dirname(fileURLToPath(import.meta.url));
const openapiDocument = JSON.parse(
  readFileSync(join(__dirname, 'docs', 'openapi.json'), 'utf-8'),
);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiDocument));

// חיבור ה-routes של הישויות.
app.use('/api/categories', categoriesRoutes);
app.use('/api/tickets', ticketsRoutes);

// 404 כללי — כל בקשה שלא נתפסה על ידי route כלשהו.
app.use(notFoundHandler);

// מטפל השגיאות המרכזי — חייב להיות *אחרון* בשרשרת ה-middlewares.
app.use(errorHandler);

export default app;
