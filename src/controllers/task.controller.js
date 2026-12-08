import * as taskService from '../services/task.service.js';
import { ApiError } from '../utils/ApiError.js';

export function getTasks(req, res) {
  const result = taskService.getAllTasks(req.validatedQuery || {});
  const response = {
    success: true,
    data: result.tasks,
  };
  if (result.pagination) {
    response.pagination = result.pagination;
  }
  return res.status(200).json(response);
}

export function getTaskById(req, res, next) {
  const { id } = req.validatedParams || req.params;
  const task = taskService.getTaskById(id);

  if (!task) {
    return next(new ApiError(404, 'TASK_NOT_FOUND', `Task with ID ${id} not found`));
  }

  return res.status(200).json({
    success: true,
    data: task,
  });
}

export function createTask(req, res) {
  const task = taskService.createTask(req.body);
  return res.status(201).json({
    success: true,
    data: task,
  });
}

export function updateTask(req, res, next) {
  const { id } = req.validatedParams || req.params;
  const updated = taskService.updateTask(id, req.body);

  if (!updated) {
    return next(new ApiError(404, 'TASK_NOT_FOUND', `Task with ID ${id} not found`));
  }

  return res.status(200).json({
    success: true,
    data: updated,
  });
}

export function deleteTask(req, res, next) {
  const { id } = req.validatedParams || req.params;
  const deleted = taskService.deleteTask(id);

  if (!deleted) {
    return next(new ApiError(404, 'TASK_NOT_FOUND', `Task with ID ${id} not found`));
  }

  return res.status(204).send();
}
