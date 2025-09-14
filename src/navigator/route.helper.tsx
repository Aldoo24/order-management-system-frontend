import { useLocalStorage } from "@/hooks/useLocalStorage";
import { isAuthenticated } from "@/utils/auth";
import { StorageKey } from "@/utils/storage";
import { Navigate, Outlet } from "react-router-dom";

export const PrivateRoute = (): JSX.Element => {
  useLocalStorage([StorageKey.ACCESS_TOKEN]);

  if (!isAuthenticated()) {
    return <Navigate to='/login' />;
  }

  return <Outlet />;
};

export const PublicRoute = (): JSX.Element => {
  return <Outlet />;
};