import { describe, expect, it } from 'vitest';
import {
  DOC_TYPES,
  DOC_STATUSES,
  EXPIRY_STATUSES,
  registerSchema,
  loginSchema,
  createMemberSchema,
  createDocumentSchema,
  updateDocumentSchema,
  listDocumentsQuerySchema,
  documentResponseSchema,
  apiErrorSchema,
} from './index.js';

describe('@docvault/shared enums', () => {
  it('exposes all expected DocType and DocStatus values', () => {
    expect(DOC_TYPES).toContain('PUC');
    expect(DOC_TYPES).toContain('DRIVING_LICENCE');
    expect(DOC_TYPES).toHaveLength(12);
    expect(DOC_STATUSES).toEqual(['PROCESSING', 'NEEDS_REVIEW', 'ACTIVE']);
    expect(EXPIRY_STATUSES).toEqual(['EXPIRED', 'EXPIRING_SOON', 'VALID', 'NO_EXPIRY']);
  });
});

describe('auth schemas', () => {
  it('validates a valid registration payload', () => {
    const parsed = registerSchema.parse({
      email: 'nikhil@example.com',
      password: 'strong-password-123',
      name: 'Nikhil',
    });
    expect(parsed.email).toBe('nikhil@example.com');
  });

  it('rejects a short password on registration', () => {
    const result = registerSchema.safeParse({
      email: 'nikhil@example.com',
      password: '123',
      name: 'Nikhil',
    });
    expect(result.success).toBe(false);
  });

  it('validates login payload', () => {
    expect(loginSchema.safeParse({ email: 'a@b.com', password: 'secret' }).success).toBe(true);
    expect(loginSchema.safeParse({ email: 'not-an-email', password: 'secret' }).success).toBe(
      false,
    );
  });
});

describe('member schemas', () => {
  it('validates member creation with optional relation', () => {
    expect(createMemberSchema.parse({ name: 'Self', relation: 'SELF' })).toEqual({
      name: 'Self',
      relation: 'SELF',
    });
    expect(createMemberSchema.parse({ name: 'Dad' })).toEqual({ name: 'Dad' });
  });
});

describe('document schemas', () => {
  it('coerces skipExtraction and query pagination parameters', () => {
    expect(createDocumentSchema.parse({ memberId: 'mem_1', skipExtraction: 'true' })).toEqual({
      memberId: 'mem_1',
      skipExtraction: true,
    });

    expect(listDocumentsQuerySchema.parse({ page: '2', limit: '10' })).toEqual({
      page: 2,
      limit: 10,
      sort: 'expiryDate',
    });
  });

  it('rejects updateDocumentSchema when expiryDate is not after issueDate', () => {
    const result = updateDocumentSchema.safeParse({
      issueDate: '2026-07-10',
      expiryDate: '2026-07-01',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('expiryDate must be after issueDate');
    }
  });

  it('accepts updateDocumentSchema when expiryDate is after issueDate', () => {
    const result = updateDocumentSchema.safeParse({
      issueDate: '2026-07-10',
      expiryDate: '2027-01-09',
      reminderOffsets: [30, 7, 1, 0],
    });
    expect(result.success).toBe(true);
  });

  it('validates documentResponseSchema and apiErrorSchema', () => {
    const doc = documentResponseSchema.parse({
      id: 'clx123',
      memberId: 'mem1',
      memberName: 'Dad',
      type: 'PUC',
      title: 'PUC – MH12AB1234',
      status: 'ACTIVE',
      docNumberMasked: '••••1234',
      holderName: 'R. Sharma',
      issueDate: '2026-07-10',
      expiryDate: '2027-01-09',
      expiryStatus: 'EXPIRING_SOON',
      daysLeft: 12,
      confidence: 0.94,
      reminderOffsets: [30, 7, 1, 0],
      createdAt: '2026-12-28T10:00:00Z',
    });
    expect(doc.type).toBe('PUC');

    const err = apiErrorSchema.parse({
      statusCode: 400,
      error: 'Bad Request',
      message: 'expiryDate must be after issueDate',
      code: 'VALIDATION_ERROR',
    });
    expect(err.statusCode).toBe(400);
  });
});
