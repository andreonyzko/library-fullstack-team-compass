import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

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

        {/* Rota temporária para vermos nosso trabalho, vamos manter por enquanto */}
        <Route path="/" element={<Navigate to="/acervo-de-livros" />} />

        <Route element={<MainLayout />}>
          <Route path="/pagina-inicial" element={<Home />} />
          <Route path="/acervo-de-livros" element={<BookCollection />} />
          <Route path="/cadastro-de-livros" element={<BookRegistration />} />
          <Route path="/usuarios-cadastrados" element={<RegisteredUsers />} />
          <Route path="/cadastro-de-usuarios" element={<UserRegistration />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
