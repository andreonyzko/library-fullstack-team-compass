import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../store/hooks";
import { type RootState } from "../store";

interface RoleRouteProps {
  requireAdmin?: boolean;
  requireUser?: boolean;
}

const RoleRoute: React.FC<RoleRouteProps> = ({
  requireAdmin = false,
  requireUser = false,
}) => {
  const { role, rehydrated } = useAppSelector((state: RootState) => state.auth);

  if (!rehydrated) return null;

  // se nenhuma role for requerida, libera acesso
  if (!requireAdmin && !requireUser) {
    return <Outlet />;
  }

  // se a role do usuário estiver permitida, libera acesso
  if (
    (requireAdmin && role === "ADMIN") ||
    (requireUser && role === "USER")
  ) {
    return <Outlet />;
  }

  // caso contrário, redireciona para login
  return <Navigate to="/login" />;
};

export default RoleRoute;
