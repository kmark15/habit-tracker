import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { routes } from "@/routes/routes";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import AppLayout from "@/layout/AppLayout";

const AppRouter = () => {
  const publicRoutes = routes.filter((route) => route.isPublic);
  const protectedRoutes = routes.filter((route) => !route.isPublic);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          {publicRoutes.map((route) => (
            <Route
              key={route.path}
              path={route.path}
              element={<route.component />}
            />
          ))}
        </Route>

        {/* Protected Route*/}
        <Route element={<ProtectedRoute />}>
          {/* Common Layout */}
          <Route element={<AppLayout />}>
            {protectedRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<route.component />}
              />
            ))}
          </Route>
        </Route>

        {/* Default */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Unknown URL */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
