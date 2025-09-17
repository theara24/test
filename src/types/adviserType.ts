export interface AdviserDetail {
  uuid: string;
  name?: string;
  email?: string;
  phoneNumber?: string;
  bio?: string;
  profileImage?: string;
  specialization?: string;
  institution?: string;
  yearsOfExperience?: number;
  isAvailable?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdviserDetailRequest {
  name: string;
  email: string;
  phoneNumber?: string;
  bio?: string;
  profileImage?: string;
  specialization?: string;
  institution?: string;
  yearsOfExperience?: number;
  isAvailable?: boolean;
}

export interface UpdateAdviserDetailRequest {
  name?: string;
  email?: string;
  phoneNumber?: string;
  bio?: string;
  profileImage?: string;
  specialization?: string;
  institution?: string;
  yearsOfExperience?: number;
  isAvailable?: boolean;
}

export interface AdviserDetailResponse {
  uuid: string;
  name: string;
  email: string;
  phoneNumber?: string;
  bio?: string;
  profileImage?: string;
  specialization?: string;
  institution?: string;
  yearsOfExperience?: number;
  isAvailable?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdviserAssignment {
  uuid: string;
  studentName: string;
  paperTitle: string;
  status: string;
  assignedDate: string;
}

export interface AdviserAssignmentResponse {
  content: AdviserAssignment[];
  pageable: {
    pageNumber: number;
    pageSize: number;
    totalElements: number;
    totalPages: number;
  };
}