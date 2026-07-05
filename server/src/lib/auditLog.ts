import type { Request } from 'express';
import { AuditLogModel } from '../models/AuditLog.js';

export async function logAudit(
  action: string,
  req: Request,
  userId?: string,
  metadata?: Record<string, unknown>,
): Promise<void> {
  try {
    await AuditLogModel.create({ userId, action, metadata, ip: req.ip });
  } catch (err) {
    // Audit logging must never break the request it's observing.
    console.error('Failed to write audit log:', err);
  }
}
