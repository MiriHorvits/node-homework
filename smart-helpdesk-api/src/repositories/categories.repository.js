/**
 * categories.repository.js — שכבת הגישה לנתונים עבור קטגוריות.
 *
 * זו השכבה *היחידה* שמכירה את מקור הנתונים. כרגע זהו מערך בזיכרון,
 * אך כל הפונקציות async כדי שבעתיד נוכל להחליף למסד נתונים אמיתי
 * בלי לשנות שורה אחת ב-service או ב-controller.
 *
 * החוזה הקבוע (service מכיר רק אותו):
 *   findAll(), findById(id), create(data), update(id, data), remove(id)
 */

// "מסד הנתונים" הזמני — מערך התחלתי בזיכרון.
let categories = [
  { id: '1', name: 'תמיכה טכנית', description: 'פניות בנושא תקלות טכניות' },
  { id: '2', name: 'חיוב ותשלומים', description: 'פניות בנושא חיובים וחשבוניות' },
];

// מונה פנימי ליצירת מזהים ייחודיים. גדל בכל יצירה.
let nextId = categories.length + 1;

export async function findAll() {
  return [...categories];
}

export async function findById(id) {
  return categories.find((category) => category.id === id) ?? null;
}

export async function create(data) {
  const category = {
    id: String(nextId++),
    name: data.name,
    description: data.description ?? '',
  };
  categories.push(category);
  return category;
}

export async function update(id, data) {
  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return null;

  const updated = { ...categories[index], ...data };
  categories[index] = updated;
  return updated;
}

export async function remove(id) {
  const index = categories.findIndex((category) => category.id === id);
  if (index === -1) return null;

  const [removed] = categories.splice(index, 1);
  return removed;
}
