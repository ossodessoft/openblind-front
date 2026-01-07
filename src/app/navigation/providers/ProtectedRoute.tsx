import { Navigate, Outlet } from "react-router-dom";
import { isAuth } from "../../../features/auth/services/auth.storage";

export default function ProtectedRoute() {
  if (!isAuth()) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}
