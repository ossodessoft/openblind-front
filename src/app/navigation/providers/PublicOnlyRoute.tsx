import { Navigate, Outlet } from "react-router-dom";
import { isAuth } from "../../../features/auth/services/auth.storage";

export default function PublicOnlyRoute() {
  if (isAuth()) return <Navigate to="/" replace />;
  return <Outlet />;
}
