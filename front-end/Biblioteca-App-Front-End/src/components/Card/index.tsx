import { useLocation } from "react-router-dom";
import "./style.css";
import BookCardImage from "../../assets/images/book-card-image.png";
import UserCardImage from "../../assets/images/user-card-image.png";
import CardButton from "../CardButton";

export default function Card() {
  const location = useLocation();
  const isBooksPage = location.pathname === "/acervo-de-livros";
  const isUsersPage = location.pathname === "/usuarios-cadastrados";

  // exemplo de status vindo do back-end
  const status = "DISPONÍVEL"; // pode ser "DISPONÍVEL" ou "EMPRESTADO"

  // regra do botão principal
  let bookButtonLabel = "Emprestar";
  if (isUsersPage) {
    bookButtonLabel = "Ver livros";
  } else if (isBooksPage && status === "EMPRESTADO") {
    bookButtonLabel = "Devolver";
  }

  return (
    <div className={`card-wrapper ${isUsersPage ? "user-card" : ""}`}>
      <div className="card-banner">
        <img
          className="image-background"
          src={isBooksPage ? BookCardImage : UserCardImage}
          alt="card-bg"
        />
        <div className="card-buttons">
          <CardButton
            type="book"
            labelOverride={bookButtonLabel}
            onClick={() =>
              console.log("Abrir modal de emprestar/devolver/ver livros")
            }
          />

          <CardButton
            type="edit"
            onClick={() => console.log("Abrir modal de edição")}
          />

          <CardButton
            type="delete"
            onClick={() => console.log("Abrir modal de exclusão")}
          />
        </div>
      </div>

      <div className="card-info">
        <p className="title">
          {isBooksPage ? "Título do livro" : "Nome do usuário"}
        </p>

        <dl className="row-author-email">
          <dt className="row-label-author-email">
            {isBooksPage ? "Autor:" : "E-mail:"}
          </dt>
          <dd className="row-value-author-email">
            {isBooksPage ? "Fulano de tal (2002)" : "usuario@email.com"}
          </dd>
        </dl>

        {isBooksPage && (
          <dl className="row-status">
            <dt className="row-label-status">Status:</dt>
            <dd className="row-value-status">{status}</dd>
          </dl>
        )}
      </div>
    </div>
  );
}
