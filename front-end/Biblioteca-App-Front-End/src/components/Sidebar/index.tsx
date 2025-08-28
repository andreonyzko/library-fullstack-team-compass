import "./style.css";

import LogoSidebarImage from "../../assets/images/logo-air-white.svg";
import SidebarCloseIcon from "../../assets/icons/close-sidebar-icon.svg";
import YellowButton from "../YellowButton";
import LogoutIcon from "../../assets/icons/logout-icon-black.svg";
import SidebarButton from "../SidebarButton";
import UserLoggedImage from "../../assets/images/user-logged-image.png";

// Ícones pretos
import BookIconBlack from "../../assets/icons/book-icon-black.svg";
import UploadBookIconBlack from "../../assets/icons/book-upload-icon-black.svg";
import UserIconBlack from "../../assets/icons/user-icon-black.svg";
import UploadUserIconBlack from "../../assets/icons/user-upload-icon-black.svg";

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { user, role } = useAppSelector((state) => state.auth);

  const handleExit = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobile = () => {
    setIsMobileOpen((s) => !s);
  };

  const closeMobile = () => {
    setIsMobileOpen(false);
  };

  useEffect(() => {
    closeMobile();
  }, [location.pathname]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const buttonsData = [
    {
      label: "Ver acervo",
      path: "/acervo-de-livros",
      icon: BookIconBlack,
    },
    {
      label: "Cadastrar livros",
      path: "/cadastro-de-livros",
      icon: UploadBookIconBlack,
    },
    {
      label: "Listar usuários",
      path: "/usuarios-cadastrados",
      icon: UserIconBlack,
    },
    {
      label: "Cadastrar usuários",
      path: "/cadastro-de-usuarios",
      icon: UploadUserIconBlack,
    },
  ];

  const visibleButtons = buttonsData.filter((btn) => {
    if (role === "USER") {
      return (
        btn.label !== "Cadastrar livros" && btn.label !== "Cadastrar usuários"
      );
    }
    return true;
  });

  return (
    <>
      <div className="mobile-header">
        <button
          className="mobile-hamburger"
          onClick={toggleMobile}
          aria-expanded={isMobileOpen}
          aria-label={isMobileOpen ? "Fechar menu" : "Abrir menu"}
        >
          <img src={SidebarCloseIcon} alt="toggle menu" />
        </button>

        <div className="mobile-logo">
          <img src={LogoSidebarImage} alt="AiR Logo" />
        </div>
      </div>

      <div
        className={`sidebar-overlay ${isMobileOpen ? "visible" : ""}`}
        onClick={closeMobile}
        aria-hidden={!isMobileOpen}
      />

      <aside
        className={`sidebar ${isCollapsed ? "collapsed" : ""} ${
          isMobileOpen ? "mobile-open" : ""
        }`}
        role="navigation"
        aria-label="Sidebar principal"
      >
        <header className="sidebar-header">
          {!isCollapsed && (
            <div className="sidebar-logo">
              <img src={LogoSidebarImage} alt="AiR Logo" />
            </div>
          )}

          <button
            className="toggle-button"
            onClick={() => {
              if (isMobileOpen) closeMobile();
              else handleToggle();
            }}
            aria-expanded={isCollapsed}
            aria-label="Alternar sidebar"
          >
            <img src={SidebarCloseIcon} alt="toggle sidebar icon" />
          </button>
        </header>

        {!isCollapsed && (
          <main className="sidebar-main">
            <nav className="sidebar-nav">
              {visibleButtons.map((btn) => (
                <SidebarButton
                  key={btn.path}
                  icon={btn.icon}
                  active={location.pathname === btn.path}
                  onClick={() => navigate(btn.path)}
                >
                  {btn.label}
                </SidebarButton>
              ))}
            </nav>

            <hr className="divider" />

            <section className="profile">
              <img src={UserLoggedImage} alt="user logged icon" />
              <p className="username">{user ? ` ${user.name}` : ""}</p>
            </section>

            <footer>
              <YellowButton icon={LogoutIcon} width="244px" onClick={handleExit}>
                Sair da conta
              </YellowButton>
            </footer>
          </main>
        )}
      </aside>
    </>
  );
}
