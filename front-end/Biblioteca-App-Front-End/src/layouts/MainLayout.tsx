import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Logo from "../assets/images/logo-air-background.svg";

export default function MainLayout() {
  return (
    <div
      className="main-container"
      style={{ display: "flex", height: "100vh" }}
    >
      <Sidebar />
      <main
        className="content-wrapper"
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
      >
        <Header />
        <div
          className="page-content"
          style={{
            display: "flex",
            flex: 1,
            justifyContent: "center",
            position: "relative",
            overflowY: "auto", // A nossa correção
          }}
        >
          <img
            src={Logo}
            alt="Logo"
            className="logo-background-image"
            style={{
              display: "flex",
              width: "250px",
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
            }}
          />
          <Outlet />
        </div>
      </main>
    </div>
  );
}
