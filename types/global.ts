export type Status = 'idle' | 'loading' | 'error' | 'success';

export enum Role {
  Admin = 'admin',
  Broker = 'broker',
  Marketing = 'marketing',
}

export interface OptionsRequest {
  forceRequest?: boolean;
}
