import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/feature/counter/counterSlice";
import { apiSlide } from "@/feature/apiSlice/apiSlice";
import { adviserDetailApi } from "@/feature/apiSlice/adviserDetailApiSlice";
import adviserDetailReducer from "@/feature/adviserSlice/adviserDetailSlice";
import { categoryApi } from "@/feature/apiSlice/categoryApiSlice";
import categoryReducer from "@/feature/categorySlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    adviserDetail: adviserDetailReducer,
    category: categoryReducer,
    [apiSlide.reducerPath]: apiSlide.reducer,
    [adviserDetailApi.reducerPath]: adviserDetailApi.reducer,
    [categoryApi.reducerPath]: categoryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(apiSlide.middleware, adviserDetailApi.middleware, categoryApi.middleware),
  devTools: process.env.NODE_ENV !== "production"
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
