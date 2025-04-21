export interface BrokerExternal {
  _id: string;
  name: string;
  phone: string;
  username: string;
  avatar: string;
  primaryEmail: string;
  workspaces: [];
  verified: boolean;
  disabled?: boolean;
}
