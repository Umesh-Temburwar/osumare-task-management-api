import { randomUUID } from 'node:crypto';
import { tasks } from '../data/tasks.js';

const SORTABLE_FIELDS = new Set(['title', 'status', 'priority', 'createdAt', 'updatedAt']);

export function getAllTasks(query = {}) {
  const { status, priority, search, sortBy, order = 'asc', page, limit } = query;

  // 1. Filtering
  let result = tasks.filter((task) => {
    if (status && task.status !== status) return false;
    if (priority && task.priority !== priority) return false;
    return true;
  });

  // 2. Searching (case-insensitive across title and description)
  if (search) {
    const term = search.toLowerCase();
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(term) ||
        task.description.toLowerCase().includes(term)
    );
  }

  // 3. Sorting (non-mutating copy)
  if (sortBy && SORTABLE_FIELDS.has(sortBy)) {
    const direction = order === 'desc' ? -1 : 1;
    result = [...result].sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      if (valA < valB) return -1 * direction;
      if (valA > valB) return 1 * direction;
      return 0;
    });
  } else {
    result = [...result];
  }

  // 4. Pagination (only when page or limit is provided)
  if (page !== undefined || limit !== undefined) {
    const currentPage = page ?? 1;
    const pageSize = limit ?? 10;
    const totalTasks = result.length;
    const totalPages = totalTasks === 0 ? 0 : Math.ceil(totalTasks / pageSize);
    const offset = (currentPage - 1) * pageSize;
    const paginatedTasks = result.slice(offset, offset + pageSize);

    return {
      tasks: paginatedTasks,
      pagination: {
        currentPage,
        limit: pageSize,
        totalTasks,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1 && totalPages > 0,
      },
    };
  }

  return { tasks: result };
}

export function getTaskById(id) {
  return tasks.find((task) => task.id === id) || null;
}

export function createTask({ title, description, status = 'pending', priority = 'medium' }) {
  const now = new Date().toISOString();
  const newTask = {
    id: randomUUID(),
    title,
    description,
    status,
    priority,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  return newTask;
}

export function updateTask(id, { title, description, status = 'pending', priority = 'medium' }) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  const existing = tasks[index];
  const updated = {
    id: existing.id,
    title,
    description,
    status,
    priority,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updated;
  return updated;
}

export function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}
