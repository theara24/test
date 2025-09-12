import { apiSlide } from "../apiSlice/apiSlice";

// Proper TypeScript interfaces based on your API response
export interface Paper {
  uuid: string;
  title: string;
  abstractText: string;
  fileUrl: string;
  thumbnailUrl: string | null;
  authorUuid: string;
  categoryNames: string[];
  status: string;
  isApproved: boolean;
  submittedAt: string;
  createdAt: string;
  isPublished: boolean;
  publishedAt: string | null;
}

interface Sort {
  unsorted: boolean;
  sorted: boolean;
  empty: boolean;
}

interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: Sort;
  offset: number;
  unpaged: boolean;
  paged: boolean;
}

interface PapersData {
  content: Paper[];
  pageable: Pageable;
  totalElements: number;
  totalPages: number;
  last: boolean;
  numberOfElements: number;
  size: number;
  number: number;
  sort: Sort;
  first: boolean;
  empty: boolean;
}

interface GetPapersResponse {
  message: string;
  papers: PapersData;
}

export const paperApi = apiSlide.injectEndpoints({
  endpoints: (builder) => ({
    getPapers: builder.query<GetPapersResponse, void>({
      query: () => ({
        url: "/papers/published",
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      }),
      providesTags: [{ type: "Paper" }],
    }),
    getPaperById: builder.query<Paper, string>({
      query: (id) => `papers/${id}`,
      providesTags: (result, error, id) => [{ type: "Paper", id }],
    }),
    getPapersWithPegination: builder.query<GetPapersResponse, void>({
      query: () => "papers/published?page=0&size=10",
      providesTags: [{ type: "Paper" }],
    }),
  }),
});

export const { useGetPapersQuery, useGetPaperByIdQuery } = paperApi;
