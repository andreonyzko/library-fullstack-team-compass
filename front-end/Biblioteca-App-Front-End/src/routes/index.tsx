import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
// Supondo que privateRoute e roleRoute também estejam aqui
import PrivateRoute from "./privateRoute";
import RoleRoute from "./roleRoute";

import Login from "../pages/Login";
import Home from "../pages/Home";
import BookCollection from "../pages/BookCollection";
import BookRegistration from "../pages/BookRegistration";
import RegisteredUsers from "../pages/RegisteredUsers";
import UserRegistration from "../pages/UserRegistration";

export default function MainRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" />} />

        <Route element={<PrivateRoute />}>
          {" "}
          {/* Envolvemos com a rota privada */}
          <Route element={<MainLayout />}>
            <Route path="/pagina-inicial" element={<Home />} />
            <Route path="/acervo-de-livros" element={<BookCollection />} />

            <Route element={<RoleRoute rolesAllowed={["ADMIN"]} />}>
              {" "}
              {/* Protegemos as rotas de Admin */}
              <Route
                path="/cadastro-de-livros"
                element={<BookRegistration />}
              />
              <Route
                path="/editar-livro/:bookId"
                element={<BookRegistration />}
              />
              <Route
                path="/usuarios-cadastrados"
                element={<RegisteredUsers />}
              />
              <Route
                path="/cadastro-de-usuarios"
                element={<UserRegistration />}
              />
              <Route
                path="/editar-usuario/:userId"
                element={<UserRegistration />}
              />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
