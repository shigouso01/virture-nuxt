import type { Role } from '~/types/global';

export interface BrokersResponse {
  data: Broker[];
  total: number;
}

export interface Broker {
  _id: string;
  name: string;
  avatar?: string;
  phone: string;
  primaryEmail: string;
  workspaces: Workspace[];
  verified: boolean;
  __v: number;
  username?: string;
  leadCount: number;
  currentWorkspaceEmail: string;
}

export interface Workspace {
  email: string;
  idWorkspace: string;
  roles: Role[] | Role;
  name: string;
  disabled?: boolean;
}
