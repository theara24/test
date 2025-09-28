import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/feature/counter/counterSlice";
import { apiSlide } from "@/feature/apiSlice/apiSlice";
import adviserDetailReducer from "@/feature/adviserSlice/adviserDetailSlice";
import categoryReducer from "@/feature/categorySlice";
import userReducer from "@/feature/users/userSlice";
import paperReducer from "@/feature/paperSlice/paperSlice";
import mediaReducer from "@/feature/mediaSlice/mediaSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    adviserDetail: adviserDetailReducer,
    category: categoryReducer,
    user: userReducer,
    paper: paperReducer,
    media: mediaReducer,
    [apiSlide.reducerPath]: apiSlide.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types
        ignoredActions: [
          'persist/PERSIST', 
          'persist/REHYDRATE',
          // Ignore RTK Query action types
          'api/executeMutation/pending',
          'api/executeMutation/fulfilled',
          'api/executeMutation/rejected',
          'api/executeQuery/pending',
          'api/executeQuery/fulfilled',
          'api/executeQuery/rejected',
        ],
      },
    }).concat(apiSlide.middleware),
  devTools: process.env.NODE_ENV !== "production"
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
