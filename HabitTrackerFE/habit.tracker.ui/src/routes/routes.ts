import DesignSystemPage from "@/design-system/DesignSystem";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import Dashboard from "@/pages/dashboard/Dashboard";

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
    path: "/designsystem",
    component: DesignSystemPage,
    isPublic: true,
  },
];
