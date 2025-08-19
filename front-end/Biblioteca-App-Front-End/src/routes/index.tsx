import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import Home from "../pages/Home";
import MainLayout from "../layouts/MainLayout";

export default function MainRoute() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Páginas sem layout (Login, SignUp, etc) */}
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Páginas com o layout principal, (sidebar, etc) */}
                <Route element={<MainLayout />}>
                    <Route path="/home" element={<Home />} />
                </Route>

                {/* <Route path="*" element={<Page404 />} /> */}
            </Routes>
        </BrowserRouter>
    );
}