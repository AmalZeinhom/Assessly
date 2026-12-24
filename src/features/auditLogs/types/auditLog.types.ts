export type AuditLogCategory =
  | "DIPLOMA"
  | "EXAM"
  | "QUESTION"
  | "USER"
  | "SYSTEM";

export type AuditLogAction =
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "SET_IMMUTABLE"
  | "SEED_DATA";

export type AuditLogSortBy = "action" | "user" | "entity" | "createdAt";

export type SortOrder = "asc" | "desc";

// Updated Fields
export interface AuditLogChange {
  oldValue?: unknown;
  newValue?: unknown;
}

export interface AuditLogMetadata {
  changes?: Record<string, AuditLogChange>;
  updatedFields?: string[];
  [key: string]: unknown;
}

export interface AuditLog {
  id: string;
  createdAt: string;
  actorUserId: string;
  actorUsername: string;
  actorEmail: string;
  actorRole: "USER" | "ADMIN" | "SUPER_ADMIN";
  category: AuditLogCategory;
  action: AuditLogAction;
  entityType: string;
  entityId: string;
  metadata: AuditLogMetadata | null;
  ipAddress: string;
  userAgent: string;
  httpMethod: string;
  path: string;
}

export interface AuditLogsMetadata {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AuditLogsResponse {
  status: boolean;
  code: number;
  payload: {
    data: AuditLog[];
    metadata: AuditLogsMetadata;
  };
}

export interface AuditLogDetailsResponse {
  status: boolean;
  code: number;
  payload: {
    auditLog: AuditLog;
  };
}

export interface AuditLogsQuery {
  page?: number;
  limit?: number;
  category?: AuditLogCategory;
  action?: AuditLogAction;
  actorUserId?: string;
  sortBy?: AuditLogSortBy;
  sortOrder?: SortOrder;
  search?: string;
}

export interface AuditLogActor {
  id: string;
  username: string;
  email: string;
  role: "USER" | "ADMIN" | "SUPER_ADMIN";
}

export interface AuditLogActorsResponse {
  status: boolean;
  code: number;
  payload: {
    data: AuditLogActor[];
    metadata: AuditLogsMetadata;
  };
}
