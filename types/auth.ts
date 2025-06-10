export type DataUserResponse = User;

export interface Workspace {
  email: string;
  idWorkspace: string;
  name: string;
}

export interface User {
  _id: string;
  name: string;
  avatar: string;
  phone: string;
  primaryEmail: string;
  workspaces: Workspace[];
}
