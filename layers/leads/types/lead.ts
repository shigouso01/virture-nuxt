export interface Lead {
  _id: string;
  assigned?: Broker;
  external_broker?: ExternalBroker;
  assignedUser?: string;
  budget?: number;
  currency?: Currency;
  email?: string;
  idWorkspace: string;
  interestedIn: string;
  location?: string;
  medium: Medium;
  marketing?: Marketing;
  name: string;
  observations?: string;
  phase: string;
  phone?: string;
  registration: string;
  source: Source;
  zones?: string;
  created_at: Date;
  updated_at: Date;
  postponed: {
    date_at: Date;
  };
  reviewed: Reviewed;
  language?: string;
}

export type Currency = 'USD' | 'MXN';

export interface Marketing {
  campaign: string;
  adSet: string;
  ad: string;
  from: string;
}

export interface Medium {
  icon: string;
  name: string;
  type: 'medium';
  _id: string;
}

export interface Source {
  icon: string;
  name: string;
  type: 'source';
  _id: string;
}

export interface Broker {
  _id: string;
  name: string;
  email: string;
  active: boolean;
  media?: { src: string };
  real_estate_group_list?: [];
}

export interface ExternalBroker {
  _id: string;
  name: string;
  email: string;
  active: boolean;
  media?: { src?: string };
}

export interface Reviewed {
  is_reviewed: boolean;
  date_at: Date | undefined;
}
