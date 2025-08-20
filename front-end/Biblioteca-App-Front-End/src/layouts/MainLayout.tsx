import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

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
            flex: 1,
            display: "flex",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
}
