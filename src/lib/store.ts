import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "@/feature/counter/counterSlice";
import { apiSlide } from "@/feature/apiSlice/apiSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [apiSlide.reducerPath]: apiSlide.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlide.middleware),
  devTools: process.env.NODE_ENV !== "production"
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
