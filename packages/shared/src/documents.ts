import { z } from 'zod';
import { docStatusSchema, docTypeSchema, expiryStatusSchema } from './enums.js';

export const isoDateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Expected YYYY-MM-DD date');

export const reminderOffsetsSchema = z.array(z.number().int().min(0).max(365)).max(10);

export const createDocumentSchema = z.object({
  memberId: z.string().min(1),
  title: z.string().trim().min(1).max(200).optional(),
  type: docTypeSchema.optional(),
  skipExtraction: z.coerce.boolean().optional(),
});
export type CreateDocumentInput = z.infer<typeof createDocumentSchema>;

export const updateDocumentSchema = z
  .object({
    memberId: z.string().min(1).optional(),
    type: docTypeSchema.optional(),
    title: z.string().trim().min(1).max(200).optional(),
    docNumber: z.string().trim().max(64).nullable().optional(),
    holderName: z.string().trim().max(120).nullable().optional(),
    issueDate: isoDateStringSchema.nullable().optional(),
    expiryDate: isoDateStringSchema.nullable().optional(),
    notes: z.string().trim().max(2000).nullable().optional(),
    reminderOffsets: reminderOffsetsSchema.optional(),
  })
  .refine(
    (data) => {
      if (data.issueDate && data.expiryDate) {
        return data.expiryDate > data.issueDate;
      }
      return true;
    },
    {
      message: 'expiryDate must be after issueDate',
      path: ['expiryDate'],
    },
  );
export type UpdateDocumentInput = z.infer<typeof updateDocumentSchema>;

export const listDocumentsQuerySchema = z.object({
  memberId: z.string().min(1).optional(),
  type: docTypeSchema.optional(),
  expiry: expiryStatusSchema.optional(),
  q: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  sort: z.enum(['expiryDate', 'createdAt', 'title']).default('expiryDate'),
});
export type ListDocumentsQuery = z.infer<typeof listDocumentsQuerySchema>;

export const documentSummarySchema = z.object({
  expired: z.number().int().nonnegative(),
  expiringSoon: z.number().int().nonnegative(),
  valid: z.number().int().nonnegative(),
  noExpiry: z.number().int().nonnegative(),
  total: z.number().int().nonnegative(),
});
export type DocumentSummaryDto = z.infer<typeof documentSummarySchema>;

export const documentResponseSchema = z.object({
  id: z.string(),
  memberId: z.string(),
  memberName: z.string(),
  type: docTypeSchema,
  title: z.string(),
  status: docStatusSchema,
  docNumberMasked: z.string().nullable(),
  holderName: z.string().nullable(),
  issueDate: isoDateStringSchema.nullable(),
  expiryDate: isoDateStringSchema.nullable(),
  expiryStatus: expiryStatusSchema,
  daysLeft: z.number().int().nullable(),
  confidence: z.number().min(0).max(1).nullable(),
  reminderOffsets: z.array(z.number().int()),
  notes: z.string().nullable().optional(),
  aiProvider: z.string().nullable().optional(),
  createdAt: z.string().datetime(),
});
export type DocumentResponseDto = z.infer<typeof documentResponseSchema>;
