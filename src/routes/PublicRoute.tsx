import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../hooks";

const PublicRoute = () => {
  const token = useAppSelector((state) => state.auth.token);

  // If user has a token, send them to dashboard. Otherwise, render the page.
  return token ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;