import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AdviserDetail } from '@/types/adviserType';
import { RootState } from '@/lib/store';
import { adviserDetailApi } from '../apiSlice/adviserDetailApiSlice';

interface AdviserDetailState {
  adviserDetails: AdviserDetail[];
  selectedAdviser: AdviserDetail | null;
  loading: boolean;
  error: string | null;
}

const initialState: AdviserDetailState = {
  adviserDetails: [],
  selectedAdviser: null,
  loading: false,
  error: null,
};

const adviserDetailSlice = createSlice({
  name: 'adviserDetail',
  initialState,
  reducers: {
    setSelectedAdviser: (state, action: PayloadAction<AdviserDetail | null>) => {
      state.selectedAdviser = action.payload;
    },
    clearAdviserError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Add matchers for API endpoints
      .addMatcher(
        adviserDetailApi.endpoints.getAllAdviserDetails.matchFulfilled,
        (state, action) => {
          state.adviserDetails = action.payload;
          state.loading = false;
          state.error = null;
        }
      )
      .addMatcher(
        adviserDetailApi.endpoints.getAdviserDetailByUuid.matchFulfilled,
        (state, action) => {
          state.selectedAdviser = action.payload;
          state.loading = false;
          state.error = null;
        }
      )
      .addMatcher(
        adviserDetailApi.endpoints.createAdviserDetail.matchFulfilled,
        (state, action) => {
          state.adviserDetails.push(action.payload);
          state.loading = false;
          state.error = null;
        }
      )
      .addMatcher(
        adviserDetailApi.endpoints.updateAdviserDetailByUuid.matchFulfilled,
        (state, action) => {
          const index = state.adviserDetails.findIndex(
            (adviser) => adviser.uuid === action.payload.uuid
          );
          if (index !== -1) {
            state.adviserDetails[index] = action.payload;
          }
          if (state.selectedAdviser?.uuid === action.payload.uuid) {
            state.selectedAdviser = action.payload;
          }
          state.loading = false;
          state.error = null;
        }
      )
      .addMatcher(
        adviserDetailApi.endpoints.deleteAdviserDetail.matchFulfilled,
        (state, action) => {
          state.loading = false;
          state.error = null;
        }
      )
      // Handle pending and rejected states
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.loading = true;
          state.error = null;
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          state.loading = false;
          state.error = action.error.message || 'An error occurred';
        }
      );
  },
});

export const { setSelectedAdviser, clearAdviserError } = adviserDetailSlice.actions;

export const selectAdviserDetails = (state: RootState) => state.adviserDetail.adviserDetails;
export const selectSelectedAdviser = (state: RootState) => state.adviserDetail.selectedAdviser;
export const selectAdviserLoading = (state: RootState) => state.adviserDetail.loading;
export const selectAdviserError = (state: RootState) => state.adviserDetail.error;

export default adviserDetailSlice.reducer;