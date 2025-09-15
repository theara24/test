import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { User, Student, Mentor, UserQueryParams } from '@/types/authTypes';

// Create the auth API slice
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/auth',
    prepareHeaders: (headers) => {
      // Add any auth headers here if needed
      headers.set('content-type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['User', 'Student', 'Mentor', 'Admin'],
  endpoints: (builder) => ({
    // Get all users (admin endpoint)
    getAllUsers: builder.query<User[], UserQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page !== undefined) queryParams.append('page', params.page.toString());
        if (params?.size !== undefined) queryParams.append('size', params.size.toString());
        if (params?.search) queryParams.append('search', params.search);
        
        const queryString = queryParams.toString();
        return queryString ? `/users?${queryString}` : '/users';
      },
      providesTags: ['User'],
    }),

    // Get user by UUID
    getUserById: builder.query<User, string>({
      query: (uuid) => `/user/${uuid}`,
      providesTags: (result, error, uuid) => [{ type: 'User', id: uuid }],
    }),

    // Get all public users
    getPublicUsers: builder.query<User[], UserQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page !== undefined) queryParams.append('page', params.page.toString());
        if (params?.size !== undefined) queryParams.append('size', params.size.toString());
        if (params?.search) queryParams.append('search', params.search);
        
        const queryString = queryParams.toString();
        return queryString ? `/user?${queryString}` : '/user';
      },
      providesTags: ['User'],
    }),

    // Get all students
    getAllStudents: builder.query<Student[], UserQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page !== undefined) queryParams.append('page', params.page.toString());
        if (params?.size !== undefined) queryParams.append('size', params.size.toString());
        if (params?.search) queryParams.append('search', params.search);
        
        const queryString = queryParams.toString();
        return queryString ? `/user/student?${queryString}` : '/user/student';
      },
      providesTags: ['Student'],
    }),

    // Get all mentors/advisors
    getAllMentors: builder.query<Mentor[], UserQueryParams | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params?.page !== undefined) queryParams.append('page', params.page.toString());
        if (params?.size !== undefined) queryParams.append('size', params.size.toString());
        if (params?.search) queryParams.append('search', params.search);
        
        const queryString = queryParams.toString();
        return queryString ? `/user/mentor?${queryString}` : '/user/mentor';
      },
      providesTags: ['Mentor'],
    }),

    // Get current user profile (when authentication is implemented)
    getCurrentUser: builder.query<User, void>({
      query: () => '/me',
      providesTags: ['User'],
    }),

    // Update user profile
    updateUserProfile: builder.mutation<User, Partial<User> & { uuid: string }>({
      query: ({ uuid, ...patch }) => ({
        url: `/user/${uuid}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (result, error, { uuid }) => [{ type: 'User', id: uuid }],
    }),

    // Delete user
    deleteUser: builder.mutation<void, string>({
      query: (uuid) => ({
        url: `/user/${uuid}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User', 'Student', 'Mentor'],
    }),
  }),
});

// Export hooks for usage in functional components
export const {
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useGetPublicUsersQuery,
  useGetAllStudentsQuery,
  useGetAllMentorsQuery,
  useGetCurrentUserQuery,
  useUpdateUserProfileMutation,
  useDeleteUserMutation,
} = authApi;

// Export the reducer
export default authApi.reducer;