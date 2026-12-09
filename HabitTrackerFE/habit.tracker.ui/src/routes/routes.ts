import DesignSystemPage from "@/design-system/DesignSystem";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Dashboard from "@/pages/dashboard/Dashboard";
import TodayPage from "@/pages/today/TodayPage";
import HabitManagementPage from "@/pages/habits/HabitManagementPage";
import HeatmapPage from "@/pages/heatmap/HeatmapPage";

export const routes = [
  {
    path: "/login",
    component: Login,
    isPublic: true,
  },
  {
    path: "/register",
    component: Register,
    isPublic: true,
  },
  {
    path: "/dashboard",
    component: Dashboard,
    isPublic: false,
  },
  {
    path: "/today-habits",
    component: TodayPage,
    isPublic: false,
  },
  {
    path: "/habits",
    component: HabitManagementPage,
    isPublic: false,
  },
  {
    path: "/heatmap",
    component: HeatmapPage,
    isPublic: false,
  },
  {
    path: "/designsystem",
    component: DesignSystemPage,
    isPublic: true,
  },
];
