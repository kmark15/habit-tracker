import { baseApi } from "./baseApi";

export interface HabitDto {
  id: number;
  userId: number;
  name: string;
  description: string | null;
  createdAt: string;
  isMandatory: boolean;
  isActive: boolean;
  updatedAt: string | null;
}

export interface CreateHabitPayload {
  title: string;
  description?: string;
  isMandatory?: boolean;
}

export interface UpdateHabitPayload {
  name: string;
  description?: string;
  isMandatory: boolean;
  isActive: boolean;
}

interface ApiResponse<T> {
  isSuccess: boolean;
  statusCode: number;
  message: string;
  data: T;
  errors: string[] | null;
}

export const habitApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getHabits: builder.query<HabitDto[], void>({
      query: () => "/habit/all",
      transformResponse: (response: ApiResponse<HabitDto[]>) => response.data,
      providesTags: ["Habits"],
    }),

    createHabit: builder.mutation<HabitDto, CreateHabitPayload>({
      query: (body) => ({
        url: "/habit",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<HabitDto>) => response.data,
      invalidatesTags: ["Habits", "TodayHabits", "Dashboard"],
    }),

    deleteHabit: builder.mutation<void, number>({
      query: (id) => ({
        url: `/habit/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Habits", "TodayHabits", "Dashboard"],
    }),

    updateHabit: builder.mutation<void, { id: number; body: UpdateHabitPayload }>({
      query: ({ id, body }) => ({
        url: `/habit/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Habits", "TodayHabits", "Dashboard"],
    }),
  }),
});

export const {
  useGetHabitsQuery,
  useCreateHabitMutation,
  useDeleteHabitMutation,
  useUpdateHabitMutation,
} = habitApi;
