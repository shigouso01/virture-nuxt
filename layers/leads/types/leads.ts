export interface LeadsResponse {
  data: Lead[];
  total: number;
}

export interface LeadsQuery {
  page?: number;
  limit?: number;
}

export interface Lead {
  _id: string;
  name: string;
  phone: string;
  email: string;
  budget: number;
  currency: Currency;
  phase?: string;
  source: string;
  medium: string;
  location?: string;
  assigned?: string;
  idWorkspace: string;
  interestedIn: string;
  observations?: string;
  isDuplicate?: boolean;
}

export enum Currency {
  MXN = 'MXN',
  USD = 'USD',
}
