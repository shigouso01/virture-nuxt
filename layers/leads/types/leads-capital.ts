export interface LeadCapital {
  _id: string;
  contact_lead_name: string;
  contact_external_broker_id?: string;
  multi_sales_opportunities: [];
  profile: string;
  currency?: 'USD' | 'MXN';
  property_type: string[];
  zones: string;
  phase: Phase;
  tracking_phase: string;
  operation_phase: string;
  registration: Registration;
  reassigned: 'none';
  postponed: Postponed;
  reviewed: Reviewed;
  assigned_at: AssignedAt;
  contact: Contact;
  observations: string;
  profile_percentage: number;
  real_estate_group_id: string;
  status: number;
  created_at: string;
  updated_at: string;
  assignments_history: AssignmentsHistory[];
  viewers: Viewer[];
  contact_broker_id?: string;
  contact_lead: ContactLead;
  external_broker: ExternalBroker;
  internal_admin?: BrokerCapital;
  totalComment: number;
  postponed_result: number;
  sales_funnel: string;
  postponed_total: PostponedTotal;
  observations_detail?: ObservationsDetail;
  miscellaneous?: Miscellaneous;
  internal_broker?: BrokerCapital;
}

export interface AssignedAt {
  is_assigned: boolean;
  date_at: string | null;
}

export interface AssignmentsHistory {
  broker_id: string;
  assigned_at: string;
  status: Phase;
  _id: string;
  reviewed_at?: string;
  contacted_at?: string;
}

export type Phase = 'active' | 'reassigned';

export interface Contact {
  medium: Medium;
  source: Medium;
  language?: string;
  searching_time: string;
  how_did_contact_us?: string;
}

export interface Medium {
  _id: string;
  status: number;
  name: string;
  media: MediumMedia;
  abbreviation: string;
}

export interface MediumMedia {
  src: string;
}

export interface ContactLead {
  _id: string;
  name: string;
  email?: string;
  real_estate_group_id: string;
  duplicated: boolean;
  createdAt: string;
  phone?: string;
}

export interface ExternalBroker {
  _id?: string;
  phone?: string;
  active?: boolean;
  sessions?: [];
  name?: string;
  email?: string;
  medium?: Registration;
  created_by?: string;
}

export type Registration = 'automatic' | 'manual';

export interface BrokerCapital {
  _id: string;
  name: string;
  email: string;
  active: boolean;
  media?: InternalAdminMedia;
  real_estate_group_list?: [];
}

export interface InternalAdminMedia {
  featured_image: FeaturedImage;
}

export interface FeaturedImage {
  src: string;
  src_avatar: string;
  cloudinary_id: string;
}

export interface Miscellaneous {
  marketing: Marketing;
}

export interface Marketing {
  campaign: string;
  adSet: string;
  ad: string;
  form: string;
}

export interface ObservationsDetail {
  link: string;
  message: string;
  category: string;
  interested_unit: string;
  contact_link: string;
}

export interface Postponed {
  is_postponed: boolean;
  date_at: string;
}

export interface PostponedTotal {
  dataTime: number;
  time: Time;
  serverTime: string;
}

export type Time = 'dd' | 'mm';

export interface Reviewed {
  is_reviewed: boolean;
  date_at: string | null;
}

export type SalesFunnel = 'MOF' | 'TOF';

export interface Viewer {
  user_id: string;
  contact_id: string;
  name: string;
  role: Role;
  first_view: string;
  last_view: string;
}

export type Role = 'admin' | 'broker';
