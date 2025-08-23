{
  /* ------------------------CODIGO ANTIGO----------------
  
import "./style.css";
import BookCardImage from "../../assets/images/book-card-image.png";
import CardButton from "../CardButton";

interface CardProps {
  title: string;
  author: string;
  publicationYear: number;
  status: string;
  onEdit: () => void;
  onDelete: () => void;
}

export default function Card({
  title,
  author,
  publicationYear,
  status,
  onEdit,
  onDelete,
}: CardProps) {
  const bookButtonLabel = status === "EMPRESTADO" ? "Devolver" : "Emprestar";

  return (
    <div className="card-wrapper">
      <div className="card-banner">
        <img className="image-background" src={BookCardImage} alt="card-bg" />
        <div className="card-buttons">
          <CardButton
            type="book"
            labelOverride={bookButtonLabel}
            onClick={() => console.log("Lógica de Emprestar/Devolver aqui")}
          />
          <CardButton type="edit" onClick={onEdit} />
          <CardButton type="delete" onClick={onDelete} />
        </div>
      </div>

      <div className="card-info">
        <p className="title">{title}</p>
        <dl className="row-author-email">
          <dt className="row-label-author-email">Autor:</dt>
          <dd className="row-value-author-email">
            {author} ({publicationYear})
          </dd>
        </dl>
        <dl className="row-status">
          <dt className="row-label-status">Status:</dt>
          <dd className="row-value-status">{status}</dd>
        </dl>
      </div>
    </div>
  );
}
*/
}

import "./style.css";
import BookCardImage from "../../assets/images/book-card-image.png";
import UserCardImage from "../../assets/images/user-card-image.png"; // Importamos a imagem do usuário
import CardButton from "../CardButton";

// Tornamos as props de livro opcionais adicionando '?'
interface CardProps {
  title?: string;
  author?: string;
  publicationYear?: number;
  status?: string;
  onEdit?: () => void;
  onDelete?: () => void;

  // Adicionamos props para usuário também opcionais
  name?: string;
  email?: string;
}

export default function Card(props: CardProps) {
  // Verificamos se é um card de livro ou de usuário pela presença do 'title'
  const isBookCard = !!props.title;

  const bookButtonLabel =
    props.status === "EMPRESTADO" ? "Devolver" : "Emprestar";

  return (
    <div className={`card-wrapper ${!isBookCard ? "user-card" : ""}`}>
      <div className="card-banner">
        <img
          className="image-background"
          src={isBookCard ? BookCardImage : UserCardImage}
          alt="card-bg"
        />
        <div className="card-buttons">
          <CardButton
            type="book"
            labelOverride={isBookCard ? bookButtonLabel : "Ver livros"}
            onClick={() => console.log("Ação principal")}
          />
          <CardButton type="edit" onClick={props.onEdit} />
          <CardButton type="delete" onClick={props.onDelete} />
        </div>
      </div>

      <div className="card-info">
        <p className="title">
          {isBookCard ? props.title : props.name || "Nome do Usuário"}
        </p>

        <dl className="row-author-email">
          <dt className="row-label-author-email">
            {isBookCard ? "Autor:" : "E-mail:"}
          </dt>
          <dd className="row-value-author-email">
            {isBookCard
              ? `${props.author} (${props.publicationYear})`
              : props.email || "usuario@email.com"}
          </dd>
        </dl>

        {isBookCard && (
          <dl className="row-status">
            <dt className="row-label-status">Status:</dt>
            <dd className="row-value-status">{props.status}</dd>
          </dl>
        )}
      </div>
    </div>
  );
}
