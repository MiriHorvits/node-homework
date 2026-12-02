/**
 * tickets.repository.js — שכבת הגישה לנתונים עבור פניות (tickets).
 *
 * כמו categories: מערך בזיכרון, אך כל הפונקציות async כדי לאפשר
 * החלפה עתידית במסד נתונים אמיתי בלי לגעת בשכבות שמעל.
 *
 * שדות פנייה: id, title, description, categoryId, priority, status, createdAt.
 * החוזה הקבוע: findAll(), findById(id), create(data), update(id, data), remove(id).
 */

let tickets = [
  {
    id: '1',
    title: 'לא מצליח להתחבר',
    description: 'המשתמש מדווח על שגיאה בעת ההתחברות למערכת.',
    categoryId: '1',
    priority: 'high',
    status: 'open',
    createdAt: '2026-01-01T09:00:00.000Z',
  },
];

let nextId = tickets.length + 1;

export async function findAll() {
  return [...tickets];
}

export async function findById(id) {
  return tickets.find((ticket) => ticket.id === id) ?? null;
}

/**
 * מחזיר את כל הפניות המשויכות לקטגוריה נתונה.
 * משמש את categories.service כדי לחסום מחיקת קטגוריה שיש לה פניות.
 */
export async function findByCategoryId(categoryId) {
  return tickets.filter((ticket) => ticket.categoryId === categoryId);
}

export async function create(data) {
  const ticket = {
    id: String(nextId++),
    title: data.title,
    description: data.description,
    categoryId: data.categoryId,
    priority: data.priority ?? 'medium',
    status: data.status ?? 'open',
    createdAt: new Date().toISOString(),
  };
  tickets.push(ticket);
  return ticket;
}

export async function update(id, data) {
  const index = tickets.findIndex((ticket) => ticket.id === id);
  if (index === -1) return null;

  const updated = { ...tickets[index], ...data };
  tickets[index] = updated;
  return updated;
}

export async function remove(id) {
  const index = tickets.findIndex((ticket) => ticket.id === id);
  if (index === -1) return null;

  const [removed] = tickets.splice(index, 1);
  return removed;
}
