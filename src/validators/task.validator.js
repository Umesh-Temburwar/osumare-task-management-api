import { z } from 'zod';

const STATUS_VALUES = ['pending', 'in-progress', 'completed'];
const PRIORITY_VALUES = ['low', 'medium', 'high'];
const SORT_FIELDS = ['title', 'status', 'priority', 'createdAt', 'updatedAt'];
const SORT_ORDERS = ['asc', 'desc'];

const nonEmptyTrimmedString = (fieldName, maxLength) =>
  z
    .string({
      required_error: `${fieldName} is required`,
      invalid_type_error: `${fieldName} must be a string`,
    })
    .trim()
    .min(1, `${fieldName} cannot be empty`)
    .max(maxLength, `${fieldName} must be at most ${maxLength} characters`);

export const taskBodySchema = z
  .object({
    title: nonEmptyTrimmedString('Title', 100),
    description: nonEmptyTrimmedString('Description', 500),
    status: z.enum(STATUS_VALUES).optional().default('pending'),
    priority: z.enum(PRIORITY_VALUES).optional().default('medium'),
  })
  .strict();

export const taskIdParamSchema = z.object({
  id: z.string().uuid('Invalid task ID format (expected UUID)'),
});

export const taskQuerySchema = z
  .object({
    status: z.enum(STATUS_VALUES).optional(),
    priority: z.enum(PRIORITY_VALUES).optional(),
    search: z.string().trim().min(1, 'Search query cannot be empty').max(100).optional(),
    sortBy: z.enum(SORT_FIELDS).optional(),
    order: z.enum(SORT_ORDERS).optional().default('asc'),
    page: z.coerce
      .number({ invalid_type_error: 'page must be a positive integer' })
      .int('page must be an integer')
      .min(1, 'page must be at least 1')
      .optional(),
    limit: z.coerce
      .number({ invalid_type_error: 'limit must be a positive integer' })
      .int('limit must be an integer')
      .min(1, 'limit must be at least 1')
      .max(100, 'limit cannot exceed 100')
      .optional(),
  })
  .strict();
