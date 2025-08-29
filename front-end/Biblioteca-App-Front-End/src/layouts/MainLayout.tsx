import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Logo from "../assets/images/logo-air-background.svg";
import styles from './MainLayout.module.css';

export default function MainLayout() {
  return (
    <div
      className={styles.main_container}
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
            overflowY: "auto",
            backgroundImage: `url(${Logo})`,
            backgroundSize: "250px",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <Outlet />
        </div>
      </main>
    </div>
  );
}
