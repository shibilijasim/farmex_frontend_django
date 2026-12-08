import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logoutUser } from "../../auth/slice/authSlice"; 

const baseQuery = fetchBaseQuery({
  baseUrl: "http://127.0.0.1:8000/",
  prepareHeaders: (headers) => {
    const token = localStorage.getItem("token");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    
    // This is fine! It tells Laravel to send back JSON responses, not HTML error pages.
    headers.set("Accept", "application/json"); 
    return headers;
  },
});

// wrapper to intercept 401 Unauthorized errors
const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    api.dispatch(logoutUser());
  }

  return result;
};

export const chatApi = createApi({
  reducerPath: "chatApi",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Messages"],
  endpoints: (builder) => ({
    getConversations: builder.query<any[], void>({
      query: () => "chat/conversations/",
      providesTags: ["Messages"], 
    }),
    getMessages: builder.query<any[], { productId: number; userId: number }>({
      query: ({ productId, userId }) => `chat/${productId}/${userId}/`,
      providesTags: ["Messages"],
    }),
    
    // THE FIX IS HERE: Changed the expected argument to FormData
    sendMessage: builder.mutation<any, FormData>({
      query: (body) => ({
        url: "chat/",
        method: "POST",
        body, // Passing FormData directly tells RTK Query to send this as a multipart file upload
      }),
      invalidatesTags: ["Messages"],
    }),
    
    markAsRead: builder.mutation<any, { product_id: number; sender_id: number }>({
      query: (body) => ({
        url: "chat/read/",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Messages"], 
    }),
  }),
});

export const { 
  useGetConversationsQuery, 
  useGetMessagesQuery, 
  useSendMessageMutation, 
  useMarkAsReadMutation 
} = chatApi;