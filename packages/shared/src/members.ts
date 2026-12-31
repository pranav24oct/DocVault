import { z } from 'zod';
import { memberRelationSchema } from './enums.js';

export const createMemberSchema = z.object({
  name: z.string().trim().min(1).max(100),
  relation: memberRelationSchema.optional(),
});
export type CreateMemberInput = z.infer<typeof createMemberSchema>;

export const updateMemberSchema = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  relation: memberRelationSchema.nullable().optional(),
});
export type UpdateMemberInput = z.infer<typeof updateMemberSchema>;

export const memberSchema = z.object({
  id: z.string(),
  userId: z.string(),
  name: z.string(),
  relation: memberRelationSchema.nullable(),
  isSelf: z.boolean(),
  createdAt: z.string().datetime(),
});
export type MemberDto = z.infer<typeof memberSchema>;
