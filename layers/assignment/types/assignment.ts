export interface AssignmentUser {
  _id: string;
  name: string;
  email: string;
  assignedLeads: number;
  isAvailable: boolean;
  guard: string;
  isNext?: boolean;
  isPrevious?: boolean;
}

export interface AssignmentCarousel {
  name: string;
  users: AssignmentUser[];
  tags?: string[];
}

export interface LogEntry {
  tipo: string;
  createdAt: Date;
  text: string;
}

export interface TableAssignmentProps {
  info: AssignmentCarousel;
}
