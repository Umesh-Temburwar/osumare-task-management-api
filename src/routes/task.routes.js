import { Router } from 'express';
import * as taskController from '../controllers/task.controller.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validate.middleware.js';
import { taskBodySchema, taskIdParamSchema, taskQuerySchema } from '../validators/task.validator.js';

const router = Router();

router.get('/', validate(taskQuerySchema, 'query'), taskController.getTasks);
router.get('/:id', validate(taskIdParamSchema, 'params'), taskController.getTaskById);
router.post('/', authenticate, authorize('admin'), validate(taskBodySchema, 'body'), taskController.createTask);
router.put(
  '/:id',
  authenticate,
  authorize('admin'),
  validate(taskIdParamSchema, 'params'),
  validate(taskBodySchema, 'body'),
  taskController.updateTask
);
router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  validate(taskIdParamSchema, 'params'),
  taskController.deleteTask
);

export default router;
