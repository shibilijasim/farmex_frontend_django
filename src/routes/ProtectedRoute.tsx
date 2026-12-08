import { Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks";
import Layout from "@/components/Layout";

const ProtectedRoute = () => {
  const token = useAppSelector((state) => state.auth.token);

  // If no token, kick them to login. Otherwise, render the Layout (which has your <Outlet />)
  return token ? <Layout /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;