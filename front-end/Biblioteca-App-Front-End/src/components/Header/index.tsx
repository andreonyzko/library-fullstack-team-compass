import "./style.css";
import { useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/acervo-de-livros":
        return "Acervo de livros";
      case "/cadastro-de-livros":
        return "Cadastro de livros";
      case "/usuarios-cadastrados":
        return "Usuários cadastrados";
      case "/cadastro-de-usuarios":
        return "Cadastro de usuários";
      default:
        return "";
    }
  };

  return (
    <header
      className={`header ${
        location.pathname !== "/acervo-de-livros" &&
        location.pathname !== "/usuarios-cadastrados"
          ? "with-margin"
          : ""
      }`}
    >
      <h1 className="header-title">{getTitle()}</h1>
    </header>
  );
}
