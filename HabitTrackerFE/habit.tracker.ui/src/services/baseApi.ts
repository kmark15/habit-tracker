import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { webConfig } from "@/config/web-config";
const baseQuery = async (args: any, api: any, extraOptions: any) => {
  const baseQueryFn = fetchBaseQuery({
    baseUrl: webConfig.htApiUrl,
  });

  return baseQueryFn(args, api, extraOptions);
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery,
  endpoints: () => ({}),
});
