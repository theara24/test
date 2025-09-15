// User interface based on the auth API response
export interface User {
  slug: string;
  uuid: string;
  userName: string;
  gender: string | null;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  imageUrl: string | null;
  status: string | null;
  createDate: string;
  updateDate: string;
  bio: string | null;
  address: string | null;
  contactNumber: string | null;
  telegramId: string | null;
  isUser: boolean;
  isAdmin: boolean;
  isStudent: boolean;
  isAdvisor: boolean;
}

// Type for Student (same as User but with isStudent: true)
export type Student = User & {
  isStudent: true;
};

// Type for Mentor/Advisor (same as User but with isAdvisor: true)
export type Mentor = User & {
  isAdvisor: true;
};

// Type for Admin (same as User but with isAdmin: true)
export type Admin = User & {
  isAdmin: true;
};

// Response types for paginated endpoints (if needed in future)
export interface UsersResponse {
  users: User[];
  totalUsers?: number;
  currentPage?: number;
  totalPages?: number;
}

export interface StudentsResponse {
  students: Student[];
  totalStudents?: number;
  currentPage?: number;
  totalPages?: number;
}

export interface MentorsResponse {
  mentors: Mentor[];
  totalMentors?: number;
  currentPage?: number;
  totalPages?: number;
}

// API query parameters
export interface UserQueryParams {
  page?: number;
  size?: number;
  search?: string;
}

// Auth context types (for future authentication state management)
export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userName: string;
  fullName: string;
}