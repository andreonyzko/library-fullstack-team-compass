import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import { useSelector, useDispatch } from "react-redux";

import "./style.css";

import LogoSidebarImage from "../../assets/images/logo-sidebar-white.png";
import SidebarCloseIcon from "../../assets/icons/close-sidebar-icon.svg";
// import PurpleButton from "../PurpleButton";
// import LogoutIcon from "../../assets/icons/logout-icon-black.svg";
import SidebarButton from "../SidebarButton";
import UserLoggedImage from "../../assets/images/user-logged-image.png";

// Ícones pretos
import BookIconBlack from "../../assets/icons/book-icon-black.svg";
import UploadBookIconBlack from "../../assets/icons/book-upload-icon-black.svg";
import UserIconBlack from "../../assets/icons/user-icon-black.svg";
import UploadUserIconBlack from "../../assets/icons/user-upload-icon-black.svg";

// import { logout, fetchUserData } from "../../store/slices/authSlice";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  //   const dispatch = useDispatch();

  //   const { user, isAuthenticated, role } = useSelector((state) => state.auth);

  //   useEffect(() => {
  //     if (isAuthenticated) {
  //       dispatch(fetchUserData());
  //     }
  //   }, [isAuthenticated, dispatch]);

  //   const handleExit = () => {
  //     dispatch(logout());
  //     navigate("/login", { replace: true });
  //   };

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };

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

  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <header className="sidebar-header">
        {!isCollapsed && (
          <div className="sidebar-logo">
            <img src={LogoSidebarImage} alt="AiR Logo" />
          </div>
        )}
        <button className="toggle-button" onClick={handleToggle}>
          <img src={SidebarCloseIcon} alt="toggle sidebar icon" />
        </button>
      </header>

      {!isCollapsed && (
        <main className="sidebar-main">
          <nav className="sidebar-nav">
            {buttonsData.map((btn) => (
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
            {/* <p className="username">{user ? ` ${user.name}` : ""}</p> */}
            <p className="username">Nome do usuário</p>
          </section>

          <footer>
            {/* <PurpleButton icon={LogoutIcon} width="100%" onClick={handleExit}>
              Sair da conta
            </PurpleButton> */}
          </footer>
        </main>
      )}
    </aside>
  );
}
