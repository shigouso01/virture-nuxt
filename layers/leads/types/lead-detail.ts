export interface LeadDetail {
  _id: string;
  contact_lead_id: string;
  contact_lead_name: string;
  contact_broker_id: string;
  assignments_history: AssignmentsHistory[];
  assignments: [];
  multi_sales_opportunities: [];
  profile: string;
  currency: string;
  property_type: [];
  phase: string;
  tracking_phase: string;
  operation_phase: string;
  registration: string;
  reassigned: string;
  postponed: Postponed;
  reviewed: Reviewed;
  assigned_at: AssignedAt;
  contact: Contact;
  observations: string;
  profile_percentage: number;
  comments: LeadComment[];
  register_leads: [];
  real_estate_group_id: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  viewers: Viewer[];
  comments_contact_broker: [];
  comments_contact_developer: [];
  comments_contact_admin: Admin[];
  comments_contact_mkt: [];
  contact_lead: ContactLead;
  external_broker: undefined | ExternalBroker;
  internal_admin: Admin;
  postponed_result: number;
  sales_funnel: string;
  postponed_total: PostponedTotal;
}

export interface AssignedAt {
  is_assigned: boolean;
  date_at: Date;
}

export interface AssignmentsHistory {
  broker_id: string;
  assigned_at: Date;
  status: string;
  _id: string;
  reviewed_at: Date;
}

export interface LeadComment {
  _id: string;
  text: string;
  created_at: Date;
  broker_id: string;
  type: LeadCommentType;
  comment_id?: string;
  image_src?: null | string;
  audio_src?: null;
}

export enum LeadCommentType {
  Comment = 'comment',
  MessageSystem = 'message_system',
}

export interface Admin {
  _id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  created_at: Date;
  updated_at: Date;
  real_estate_group_id: string;
  real_estate_develop_id: string[];
  player_id: string;
  exam_passed: [];
  status: number;
  active: boolean;
  __v: number;
  nickname?: string;
  media?: InternalAdminMedia;
}

export interface InternalAdminMedia {
  featured_image: FeaturedImage;
}

export interface FeaturedImage {
  src: string;
  src_avatar: string;
  cloudinary_id: string;
}

export interface Contact {
  medium: Medium;
  source: Medium;
  language: string;
  searching_time: Date;
}

export interface Medium {
  _id: string;
  status: number;
  name: string;
  media: MediumMedia;
  created_at: Date;
  updated_at: Date;
  __v: number;
  abbreviation: string;
  default_active: number;
}

export interface MediumMedia {
  name: string;
  src: string;
  cloudinary_id: string;
}

export interface ContactLead {
  _id: string;
  name: string;
  phone: string;
  status: number;
  created_at: Date;
  updated_at: Date;
  real_estate_group_id: string;
  duplicated: boolean;
  createdAt: Date;
  __v: number;
}

export interface Postponed {
  is_postponed: boolean;
  date_at: Date;
}

export interface PostponedTotal {
  dataTime: number;
  time: string;
  serverTime: Date;
}

export interface Reviewed {
  is_reviewed: boolean;
  date_at: Date;
}

export interface Viewer {
  user_id: string;
  contact_id: string;
  name: string;
  role: string;
  first_view: Date;
  last_view: Date;
}

export interface ExternalBroker {
  _id: string;
  name: string;
  email: string;
  phone: string;
  media?: { src: string };
  type: string;
  created_at: Date;
  updated_at: Date;
  real_estate_group_id: string;
  real_estate_develop_id: string[];
  player_id: string;
  exam_passed: [];
  status: number;
  active: boolean;
  medium?: string;
}
