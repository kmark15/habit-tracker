// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { webConfig } from "@/config/web-config";

// const baseQuery = fetchBaseQuery({
//   baseUrl: webConfig.htApiUrl,
//   prepareHeaders: (headers) => {
//     // Get token from sessionStorage
//     const token = sessionStorage.getItem("token");

//     // If we have a token, set it in the header
//     if (token) {
//       headers.set("authorization", `Bearer ${token}`);
//     }

//     return headers;
//   },
// });

// export const baseApi = createApi({
//   reducerPath: "api",
//   baseQuery,
//   tagTypes: ["Dashboard", "Week", "TodayHabits", "WeekProductivity"],
//   endpoints: () => ({}),
// });


import {
  createApi,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";

import { webConfig } from "@/config/web-config";

const dynamicBaseQuery = async (
  args: any,
  api: any,
  extraOptions: any,
) => {
  const rawBaseQuery = fetchBaseQuery({
    baseUrl: webConfig.htApiUrl,

    prepareHeaders: (headers) => {
      const token = sessionStorage.getItem("token");

      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }

      return headers;
    },
  });

  return rawBaseQuery(args, api, extraOptions);
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: dynamicBaseQuery,
  tagTypes: [
    "Dashboard",
    "Week",
    "TodayHabits",
    "WeekProductivity",
    "Habits",
    "Monthly",
  ],
  endpoints: () => ({}),
});
