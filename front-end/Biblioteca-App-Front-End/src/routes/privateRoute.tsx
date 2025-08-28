import { Navigate, Outlet } from "react-router-dom";
import Cookies from "js-cookie";
import { type RootState } from "../store/index";
import { useAppSelector } from "../store/hooks";

const PrivateRoute = () => {
  const { isAuthenticated, rehydrated } = useAppSelector(
    (state: RootState) => state.auth
  );
  const token = Cookies.get("token");

  if (!rehydrated) {
    return null;
  }

  if (!isAuthenticated && !token) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default PrivateRoute;
