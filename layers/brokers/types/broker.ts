import type { Role } from '~/types/global';

export type BrokerResponse = Broker;
export interface Broker {
  _id: string;
  name: string;
  username?: string;
  avatar: string;
  phone: string;
  primaryEmail: string;
  currentWorkspaceEmail: string;
  workspaces: Workspace[];
  verified: boolean;
  leadCount?: number;
  __v: number;
}

export interface Workspace {
  email: string;
  idWorkspace: string;
  roles: string[] | string;
  name: string;
  disabled?: boolean;
}

export interface StateBrokerUpdate {
  name: string;
  role: Role | undefined;
  username?: string;
  primaryEmail: string;
  email: string;
  phone: string;
  avatar: string;
  avatarFile: null | File;
}

export type StateBrokerCreate = BrokerCreateRequest;

export interface BrokerCreateRequest {
  name: string;
  role: Role | undefined;
  username: string;
  primaryEmail: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  avatar: string;
  avatarFile: null | File;
}

export interface BrokerCreateResponse {
  name: string;
  username: string;
  avatar: string;
  phone: string;
  primaryEmail: string;
  workspaces: Workspace[];
  verified: boolean;
  currentWorkspaceEmail: string;
  _id: string;
  __v: number;
}
