import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/slice/authSlice";
import { authApi } from "./auth/api/authApi";
import { productApi } from "./products/api/productApi";
import { chatApi } from "./chat/api/chatApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
    [productApi.reducerPath]: productApi.reducer,
    [chatApi.reducerPath]: chatApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, productApi.middleware, chatApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;