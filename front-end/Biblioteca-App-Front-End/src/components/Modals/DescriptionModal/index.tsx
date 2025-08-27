import "./style.css";
import { useEffect, useState, type ReactNode } from "react";
import CloseIcon from "../../../assets/icons/close-icon-gray.svg";

interface DescriptionModalProps {
  children: ReactNode;
  closeModal: () => void;
  title: string;
}

export default function DescriptionModal({
  children,
  closeModal,
  title,
}: DescriptionModalProps) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    if (closing) return;
    setClosing(true);

    setTimeout(() => {
      closeModal();
    }, 500);
  };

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
            <div className="description-modal-title">{title}</div>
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
