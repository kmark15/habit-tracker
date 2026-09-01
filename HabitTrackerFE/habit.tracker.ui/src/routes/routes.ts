import DesignSystemPage from "@/design-system/DesignSystem";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";

export const routes = [
  {
    path: "/login",
    component: Login,
  },
  {
    path: "/register",
    component: Register,
  },
  {
    path: "/designsystem",
    component: DesignSystemPage,
  },
];
