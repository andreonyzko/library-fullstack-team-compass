import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store, persistor } from "../store";
import { PersistGate } from "redux-persist/integration/react";
import RoleRoute from "./roleRoute";
import PrivateRoute from "./privateRoute";

import { setRehydrated } from "../store/slices/authSlice";
import { useAppDispatch } from "../store/hooks";

import MainLayout from "../layouts/MainLayout";

import Login from "../pages/Login";
import Home from "../pages/Home";
import BookCollection from "../pages/BookCollection";
import BookRegistration from "../pages/BookRegistration";
import RegisteredUsers from "../pages/RegisteredUsers";
import UserRegistration from "../pages/UserRegistration";
import Page404 from "../pages/Page404";

export default function MainRoute() {
  const dispatch = useAppDispatch();

  const onBeforeLift = () => {
    dispatch(setRehydrated(true));
  };
  return (
    <Provider store={store}>
      <PersistGate
        loading={null}
        persistor={persistor}
        onBeforeLift={onBeforeLift}
      >
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />

            <Route element={<PrivateRoute />}>
            
              <Route element={<MainLayout />}>
                <Route path="/pagina-inicial" element={<Home />} />
                <Route path="/acervo-de-livros" element={<BookCollection />} />
                <Route
                  path="/usuarios-cadastrados"
                  element={<RegisteredUsers />}
                />

                <Route element={<RoleRoute requireAdmin />}>
                  <Route
                    path="/cadastro-de-usuarios"
                    element={<UserRegistration />}
                  />
                  <Route
                    path="/cadastro-de-livros"
                    element={<BookRegistration />}
                  />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<Page404 />} />
          </Routes>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}
