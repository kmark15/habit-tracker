import { baseApi } from "./baseApi";

// Types matching backend DTOs
export interface DashboardDto {
  streak: number;
  activeDays: number;
  consistency: number;
  totalHabits: number;
  completedToday: number;
  mandatoryHabits: number;
}

export interface WeekStatusDto {
  date: string; // ISO date string
  status: "success" | "fail" | "none";
}

export interface TodayHabitDto {
  habitId: number;
  title: string;
  isMandatory: boolean;
  isCompleted: boolean;
}

export interface HabitStatusDto {
  habitId: number;
  habitName: string;
  isCompleted: boolean;
}

export interface ToggleHabitEntryDto {
  habitId: number;
  date: string; // ISO date string
}

export interface HabitEntryDto {
  id: number;
  habitId: number;
  date: string;
  isCompleted: boolean;
  createdAt: string;
  userId: number;
}

export interface WeekProductivityDto {
  completed: number;
  missed: number;
  pending: number;
  total: number;
  completionRate: number;
}

// Backend returns ApiResponse<T> wrapper, extract data
interface ApiResponse<T> {
  isSuccess: boolean;
  statusCode: number;
  message: string;
  data: T;
  errors: string[] | null;
}

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardDto, void>({
      query: () => "/dashboard",
      transformResponse: (response: ApiResponse<DashboardDto>) => response.data,
      providesTags: ["Dashboard"],
    }),
    getWeekStatus: builder.query<WeekStatusDto[], void>({
      query: () => "/habit-entries/week",
      transformResponse: (response: ApiResponse<WeekStatusDto[]>) => response.data,
      providesTags: ["Week"],
    }),
    getWeekProductivity: builder.query<WeekProductivityDto, void>({
      query: () => "/habit-entries/week-productivity",
      transformResponse: (response: ApiResponse<WeekProductivityDto>) => response.data,
      providesTags: ["WeekProductivity"],
    }),
    getTodayHabits: builder.query<TodayHabitDto[], void>({
      query: () => "/habit/today",
      transformResponse: (response: ApiResponse<TodayHabitDto[]>) => response.data,
      providesTags: ["TodayHabits"],
    }),
    toggleHabit: builder.mutation<HabitEntryDto, ToggleHabitEntryDto>({
      query: (body) => ({
        url: "/habit-entries/toggle",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<HabitEntryDto>) => response.data,
      invalidatesTags: ["Dashboard", "Week", "TodayHabits", "WeekProductivity"],
    }),
  }),
});

export const {
  useGetDashboardQuery,
  useGetWeekStatusQuery,
  useGetWeekProductivityQuery,
  useGetTodayHabitsQuery,
  useToggleHabitMutation,
} = dashboardApi;