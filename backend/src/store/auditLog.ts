export interface AuditEntry {
  method: string;
  route: string;
  userId: string | null;
  requestBody: unknown;
  statusCode: number;
  durationMs: number;
  timestamp: string;
}

export interface AuditFilters {
  userId?: string;
  action?: string;
  from?: string;
  to?: string;
}

const logs: AuditEntry[] = [];

export const auditLog = {
  push(entry: AuditEntry): void {
    logs.push(entry);
  },

  query(filters: AuditFilters = {}): AuditEntry[] {
    let result = [...logs];

    if (filters.userId) {
      result = result.filter((l) => l.userId === filters.userId);
    }
    if (filters.action) {
      result = result.filter((l) => l.method === filters.action!.toUpperCase());
    }
    if (filters.from) {
      const from = new Date(filters.from);
      result = result.filter((l) => new Date(l.timestamp) >= from);
    }
    if (filters.to) {
      const to = new Date(filters.to);
      result = result.filter((l) => new Date(l.timestamp) <= to);
    }

    return result;
  },

  all(): AuditEntry[] {
    return [...logs];
  },
};
