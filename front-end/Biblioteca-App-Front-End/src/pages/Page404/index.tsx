import { useNavigate } from "react-router-dom";
import YellowButton from "../../components/YellowButton";
import Error404Image from "../../assets/images/error-404-image.svg";
import "./style.css";

export default function Page404() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(-1);
  };

  return (
    <div className="page-error-container">
      <div className="page-error-content">
        <img src={Error404Image} alt="erro 404" className="page-error-image" />
        <h1 className="page-error-title">Página não encontrada</h1>
        <p className="page-error-text">
          Procuramos essa página em todos os lugares, mas não a encontramos. Tem
          certeza de que o URL está correto?
        </p>
        <YellowButton onClick={handleClick}>
          Voltar à página inicial
        </YellowButton>
      </div>
    </div>
  );
}
