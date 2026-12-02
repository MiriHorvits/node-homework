import * as categoriesService from '../services/categories.service.js';

/**
 * categories.controller.js — שכבת התיווך בין HTTP ללוגיקה העסקית.
 *
 * תפקידו: לקרוא מ-req, לקרוא ל-service, ולשלוח תגובה.
 * אסור: לוגיקה עסקית, גישה לנתונים, ו-try/catch.
 * שגיאות מ-async עוברות אוטומטית ל-errorHandler (Express 5).
 */

export async function getCategories(req, res) {
  const categories = await categoriesService.getAllCategories();
  res.json(categories);
}

export async function getCategory(req, res) {
  const category = await categoriesService.getCategoryById(req.params.id);
  res.json(category);
}

export async function createCategory(req, res) {
  const category = await categoriesService.createCategory(req.body);
  res.status(201).json(category);
}

export async function updateCategory(req, res) {
  const category = await categoriesService.updateCategory(req.params.id, req.body);
  res.json(category);
}

export async function deleteCategory(req, res) {
  await categoriesService.deleteCategory(req.params.id);
  res.status(204).end();
}
