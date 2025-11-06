export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
  bio?: string;
  phone?: string;
  graduationYear: number;
  department: string;
  degreeProgram?: string;
  studentId?: string;
  currentJob?: string;
  company?: string;
  location?: string;
  linkedinUrl?: string;
  role: "ADMIN" | "ALUMNI";
  createdAt: string;
  updatedAt?: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  location?: string;
  imageUrl?: string;
  createdBy: {
    id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  imageUrl?: string;
  createdBy: {
    id: string;
    firstName: string;
    lastName: string;
    profileImage?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  status: string;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface ApiResponse<T> {
  status: string;
  message?: string;
  data: T;
}

export interface PaginationData<T> {
  items: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface Complaint {
  id: string;
  subject: string;
  message: string;
  status: "PENDING" | "RESOLVED";
  createdBy: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  replies: ComplaintReply[];
  createdAt: string;
  updatedAt: string;
}

export interface ComplaintReply {
  id: string;
  message: string;
  repliedBy: {
    id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
}

export interface ServiceSchedule {
  id: string;
  title: string;
  description: string;
  activityDate: string;
  location?: string;
  status: "COMPLETED" | "UPCOMING";
  createdBy: {
    id: string;
    firstName: string;
    lastName: string;
  };
  createdAt: string;
  updatedAt: string;
}
