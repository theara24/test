export interface UserProfile {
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
  createDate: string; // ISO date string (e.g. "2025-09-12")
  updateDate: string; // ISO date string
  bio: string | null;
  address: string | null;
  contactNumber: string | null;
  telegramId: string | null;
  isUser: boolean;
  isAdmin: boolean;
  isStudent: boolean;
  isAdvisor: boolean;
}

// Alias for consistency with API endpoints
export type User = UserProfile;

// Response type wrappers
export interface GetUsersResponse {
  users: User[];
  total?: number;
}

export interface GetUserByIdResponse {
  user: User;
}

export interface GetUsersByRoleResponse {
  users: User[];
  total?: number;
}

export interface GetUserBySlugResponse {
  users: User[];
}

// User role types
export type UserRole = 'student' | 'mentor' | 'admin' | 'user';

// User filter types
export interface UserFilters {
  role?: UserRole;
  search?: string;
  isActive?: boolean;
}
