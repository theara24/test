import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { 
  CategoryRequest, 
  CategoryResponse,
  CategoryPaginationResponse
} from '@/types/categoryType';

export const categoryApi = createApi({
  reducerPath: 'categoryApi',
  baseQuery: fetchBaseQuery({ 
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
    credentials: 'include',
    prepareHeaders: (headers) => {
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Category'],
  endpoints: (builder) => ({
    getAllCategories: builder.query<CategoryPaginationResponse, { page?: number; size?: number; sortBy?: string; direction?: string }>({
      query: ({ page = 0, size = 10, sortBy = 'createdDate', direction = 'desc' }) => 
        `/api/v1/categories?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`,
      providesTags: ['Category'],
    }),
    
    searchCategoriesBySlug: builder.query<CategoryPaginationResponse, { slug: string; page?: number; size?: number }>({
      query: ({ slug, page = 0, size = 10 }) => 
        `/api/v1/categories/slug?slug=${slug}&page=${page}&size=${size}`,
      providesTags: ['Category'],
    }),
    
    createCategory: builder.mutation<{ message: string }, CategoryRequest>({
      query: (categoryRequest) => ({
        url: '/api/v1/categories',
        method: 'POST',
        body: categoryRequest,
      }),
      invalidatesTags: ['Category'],
    }),
    
    updateCategory: builder.mutation<{ message: string }, { uuid: string; request: CategoryRequest }>({
      query: ({ uuid, request }) => ({
        url: `/api/v1/categories/${uuid}`,
        method: 'PUT',
        body: request,
      }),
      invalidatesTags: ['Category'],
    }),
    
    deleteCategory: builder.mutation<{ message: string }, string>({
      query: (uuid) => ({
        url: `/api/v1/categories/${uuid}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Category'],
    }),
  }),
});

export const {
  useGetAllCategoriesQuery,
  useSearchCategoriesBySlugQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoryApi;