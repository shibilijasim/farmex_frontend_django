import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

type RegisterRequest = {
  first_name: string;
  last_name: string;
  username: string;
  password: string;
  password_confirmation: string;
};

type LoginRequest = {
  username: string;
  password: string;
};

export type AuthResponse = {
  message: string;
  user: {
    id: number;
    first_name: string;
    last_name: string;
    username: string;
  };
  token: string;
  token_type: string;
};

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://127.0.0.1:8000/",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  endpoints: (builder) => ({
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: (body) => ({
        url: "register/",
        method: "POST",
        body,
      }),
    }),
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (body) => ({
        url: "login/",
        method: "POST",
        body,
      }),
    }),
    getMe: builder.query<AuthResponse["user"], void>({
      query: () => ({
        url: "me/",
        method: "GET",
      }),
      transformResponse: (response: { id: number; first_name: string; last_name: string; username: string }) =>
        response,
    }),
    changePassword: builder.mutation<any, { current_password: string; new_password: string; new_password_confirmation: string }>({
      query: (body) => ({
        url: "change-password/",
        method: "POST",
        body,
      }),
    }),
    updateProfile: builder.mutation<any, { first_name: string; last_name: string; username: string }>({
      query: (body) => ({
        url: "profile/",
        method: "PUT",
        body,
      }),
    }),

  }),
});

export const { useRegisterMutation, useLoginMutation, useGetMeQuery, useChangePasswordMutation, useUpdateProfileMutation } = authApi;