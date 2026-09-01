import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/store/authSlice";
import { baseApi } from "@/services/baseApi";

export const store = configureStore({
  reducer: { auth: authReducer, [baseApi.reducerPath]: baseApi.reducer },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

// RootState = the complete shape of this Redux store.
// AppDispatch = the correct type of this Redux store's dispatch function.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
