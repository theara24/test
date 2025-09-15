import { apiSlide } from './apiSlice';
import { Paper, GetPapersResponse } from '@/types/paperType';

export interface User {
  uuid: string;
  name: string;
  email?: string;
  // Add other fields as needed
}

export const paperApi = apiSlide.injectEndpoints({
  endpoints: (builder) => ({
    getPublishedPapers: builder.query<GetPapersResponse, { page?: number; size?: number }>({
      query: ({ page = 0, size = 10 }) => `papers?page=${page}&size=${size}`,
      providesTags: ['Paper'],
    }),
    
    getPaperById: builder.query<Paper, string>({
      query: (uuid) => `papers/${uuid}`,
      providesTags: (result, error, uuid) => [{ type: 'Paper', id: uuid }],
    }),
    
    getUserById: builder.query<User, string>({
      query: (uuid) => `users/${uuid}`,
      providesTags: (result, error, uuid) => [{ type: 'User', id: uuid }],
    }),
    
    // Add more endpoints as needed for your paper management
    createPaper: builder.mutation<Paper, Partial<Paper>>({
      query: (paper) => ({
        url: 'papers',
        method: 'POST',
        body: paper,
      }),
      invalidatesTags: ['Paper'],
    }),
    
    updatePaper: builder.mutation<Paper, { uuid: string; data: Partial<Paper> }>({
      query: ({ uuid, data }) => ({
        url: `papers/${uuid}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { uuid }) => [{ type: 'Paper', id: uuid }],
    }),
    
    deletePaper: builder.mutation<{ success: boolean }, string>({
      query: (uuid) => ({
        url: `papers/${uuid}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Paper'],
    }),
  }),
});

export const {
  useGetPublishedPapersQuery,
  useGetPaperByIdQuery,
  useGetUserByIdQuery,
  useCreatePaperMutation,
  useUpdatePaperMutation,
  useDeletePaperMutation,
} = paperApi;
