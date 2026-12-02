import { Router } from 'express';
import * as categoriesController from '../controllers/categories.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createCategorySchema,
  updateCategorySchema,
} from '../schemas/categories.schema.js';

/**
 * categories.routes.js — מיפוי נתיבי HTTP לפעולות ה-controller.
 *
 * שכבת הראוטים דקה: רק נתיב + handler. אין לוגיקה כאן.
 * (middleware הוולידציה של Zod יתווסף לנתיבי POST/PUT בשלב 5.)
 */
const router = Router();

router.get('/', categoriesController.getCategories);
router.get('/:id', categoriesController.getCategory);
router.post('/', validate(createCategorySchema), categoriesController.createCategory);
router.put('/:id', validate(updateCategorySchema), categoriesController.updateCategory);
router.delete('/:id', categoriesController.deleteCategory);

export default router;
