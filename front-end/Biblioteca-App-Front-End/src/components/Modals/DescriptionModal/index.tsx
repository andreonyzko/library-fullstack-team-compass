import "./style.css";
import { useEffect, useState } from "react";
import CloseIcon from "../../../assets/icons/close-icon-gray.svg";

interface DescriptionModalProps {
  children: React.ReactNode;
  closeModal: () => void;
}

export default function DescriptionModal({
  children,
  closeModal,
}: DescriptionModalProps) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    if (closing) return;
    setClosing(true);

    setTimeout(() => {
      closeModal();
    }, 500);
  };

  // Bloqueia o scroll da página quando o modal abre
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="description-modal-background">
      <div className={`description-modal-wrapper ${closing ? "closing" : ""}`}>
        <div className="description-modal-container">
          <div className="description-modal-header">
            <div className="description-modal-title">Livros emprestados</div>
            <button
              className="description-modal-close-button"
              onClick={handleClose}
              aria-label="Fechar"
            >
              <img src={CloseIcon} className="close-icon" alt="Fechar" />
            </button>
          </div>
          <div className="description-modal-main-content">{children}</div>
        </div>
      </div>
    </div>
  );
}
