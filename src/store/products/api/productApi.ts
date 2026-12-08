import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export type ProductType = {
  id: number;
  product_name: string;
  quantity: string;
  price: string;
  description: string;
  images: { id: number; image_path: string }[];
  user?: {
    id: number;
    first_name: string;
    last_name: string;
    username: string;
  };
};

export const productApi = createApi({
  reducerPath: "productApi",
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
  tagTypes: ["Products"], // Used for automatic refetching
  endpoints: (builder) => ({
    getProducts: builder.query<ProductType[], void>({
      query: () => "products",
      providesTags: ["Products"],
    }),
    getProductById: builder.query<ProductType, number>({
      query: (id) => `products/${id}`,
      providesTags: (_result, _error, id) => [{ type: "Products", id }],
    }),
    createProduct: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "products/",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Products"],
    }),
    updateProduct: builder.mutation<any, { id: number; formData: FormData }>({
      query: ({ id, formData }) => {
        // Laravel requires _method=PUT for multipart/form-data updates
        formData.append("_method", "PUT");
        return {
          url: `products/${id}`,
          method: "POST", 
          body: formData,
        };
      },
      invalidatesTags: ["Products"],
    }),
    deleteProduct: builder.mutation<any, number>({
      query: (id) => ({
        url: `products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Products"],
    }),
    getAllProducts: builder.query<ProductType[], any>({ 
      query: (filters) => {                            
        let url = 'explore/';
        
       
        if (filters) {
          const params = new URLSearchParams();
          if (filters.minPrice) params.append('min_price', filters.minPrice);
          if (filters.maxPrice) params.append('max_price', filters.maxPrice);
          if (filters.sort) params.append('sort', filters.sort);
          if (filters.lat) params.append('lat', filters.lat);
          if (filters.lng) params.append('lng', filters.lng);
          
          const queryString = params.toString();
          if (queryString) {
            url += `?${queryString}`;
          }
        }
        
        return url; 
      },
      providesTags: ["Products"],
    }),
  }),
});

export const { 
  useGetProductsQuery, 
  useGetProductByIdQuery,
  useCreateProductMutation, 
  useUpdateProductMutation, 
  useDeleteProductMutation,
  useGetAllProductsQuery
} = productApi;