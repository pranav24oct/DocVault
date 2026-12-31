import { z } from 'zod';

export const DOC_TYPES = [
  'PUC',
  'DRIVING_LICENCE',
  'VEHICLE_RC',
  'VEHICLE_INSURANCE',
  'HEALTH_INSURANCE',
  'PASSPORT',
  'PAN',
  'AADHAAR',
  'RENT_AGREEMENT',
  'WARRANTY',
  'SUBSCRIPTION',
  'OTHER',
] as const;

export const docTypeSchema = z.enum(DOC_TYPES);
export type DocType = z.infer<typeof docTypeSchema>;

export const DOC_STATUSES = ['PROCESSING', 'NEEDS_REVIEW', 'ACTIVE'] as const;
export const docStatusSchema = z.enum(DOC_STATUSES);
export type DocStatus = z.infer<typeof docStatusSchema>;

export const CHANNEL_TYPES = ['EMAIL', 'TELEGRAM', 'WEB_PUSH'] as const;
export const channelTypeSchema = z.enum(CHANNEL_TYPES);
export type ChannelType = z.infer<typeof channelTypeSchema>;

export const REMINDER_STATUSES = ['PENDING', 'SENDING', 'SENT', 'FAILED', 'CANCELLED'] as const;
export const reminderStatusSchema = z.enum(REMINDER_STATUSES);
export type ReminderStatus = z.infer<typeof reminderStatusSchema>;

export const EXPIRY_STATUSES = ['EXPIRED', 'EXPIRING_SOON', 'VALID', 'NO_EXPIRY'] as const;
export const expiryStatusSchema = z.enum(EXPIRY_STATUSES);
export type ExpiryStatus = z.infer<typeof expiryStatusSchema>;

export const MEMBER_RELATIONS = ['SELF', 'PARENT', 'SIBLING', 'VEHICLE', 'OTHER'] as const;
export const memberRelationSchema = z.enum(MEMBER_RELATIONS);
export type MemberRelation = z.infer<typeof memberRelationSchema>;
