import type { Role } from './global';

export interface PermissionsResponse {
  id: string;
  name: string;
  roles: Role;
  permissions: Permissions;
}

export interface Permissions {
  user: Permission;
  desarrollos: Permission;
  report: Report;
  cotizador: Permission;
  lead: Permission;
  asignacion: Permission;
  propiedades: Permission;
  presentaciones: Permission;
  commentarios: Permission;
  lead_tracking: Permission;
}

export interface Permission {
  create?: boolean;
  read: boolean;
  update: boolean;
  delete?: boolean;
  scope?: string;
}

export interface Report {
  custom: Custom;
}

export interface Custom {
  anual: boolean;
  campaing: boolean;
  commerce: boolean;
  stats: boolean;
}
