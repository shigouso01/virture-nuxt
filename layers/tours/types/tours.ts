export default interface Tour {
  _id: string;
  title: string;
  createBy: string;
  startTourAt: Date; // ISO date string
  status: TourStatus;
  propertiesData: {
    position: number;
    propertyId: string;
    visited: boolean;
    _id: string;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
  }[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
  leadId: {
    _id: string;
    name: string;
    phone: string;
    email: string;
  };
  workspace: string;
}

export enum TourStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}
