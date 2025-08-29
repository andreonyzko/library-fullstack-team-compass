import "./style.css";
import BookCardImage from "../../assets/images/book-card-image.png";
import UserCardImage from "../../assets/images/user-card-image.png";
import CardButton from "../CardButton";
import { useAppSelector } from "../../store/hooks";

interface CardProps {
  title?: string;
  author?: string;
  publicationYear?: number;
  status?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  name?: string;
  email?: string;
  onBookAction?: () => void;
  onViewBooks?: () => void;
}

export default function Card(props: CardProps) {
  const role = useAppSelector((state) => state.auth.role);
  const isBookCard = !!props.title;
  const bookButtonLabel = props.status === "EMPRESTADO" ? "Devolver" : "Emprestar";

  return (
    <div className={`card-wrapper ${!isBookCard ? "user-card" : ""}`}>
      <div className="card-banner">
        <img
          className="image-background"
          src={isBookCard ? BookCardImage : UserCardImage}
          alt="card-bg"
        />
        <div className="card-buttons">
          {(props.onBookAction || props.onViewBooks) && <CardButton
            type="book"
            labelOverride={isBookCard ? bookButtonLabel : "Ver livros"}
            onClick={isBookCard ? () => { props.onBookAction?.(); console.log("Ação de livro acionada"); } : () => { props.onViewBooks?.(); console.log("Ação de usuário acionada"); }}
          />
          }
          {role === "ADMIN" && (
            <>
              {props.onEdit && <CardButton type="edit" onClick={props.onEdit} />}
              {props.onDelete && <CardButton type="delete" onClick={props.onDelete} />}
            </>
          )}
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
        {(isBookCard && props.status) && (
          <dl className="row-status">
            <dt className="row-label-status">Status:</dt>
            <dd className="row-value-status">{props.status}</dd>
          </dl>
        )}
      </div>
    </div>
  );
}
