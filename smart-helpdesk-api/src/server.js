import 'dotenv/config';
import app from './app.js';

/**
 * server.js — מפעיל את השרת בפועל.
 *
 * זהו הקובץ היחיד שמדבר עם פורט. הוא קורא את PORT ממשתני הסביבה
 * (נטענים מקובץ .env דרך dotenv) ומאזין לו.
 */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Smart Helpdesk API running on http://localhost:${PORT}`);
});
