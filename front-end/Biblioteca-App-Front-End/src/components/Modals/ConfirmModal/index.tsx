import "./style.css";
import { useState } from "react";
import IconWarning from ".././../../assets/icons/warning-icon-orange.svg";
import YellowButton from "../../YellowButton";
import ModalCancelButton from "../../ModalCancelButton";

interface ConfirmModalProps {
  title: string;
  text: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export default function ConfirmModal({
  title,
  text,
  onConfirm,
  onCancel,
  isLoading = false,
}: ConfirmModalProps) {
  const [closing, setClosing] = useState(false);

  const handleConfirm = () => {
    close(onConfirm);
  };

  const handleCancel = () => {
    close(onCancel);
  };

  const close = (callback: () => void) => {
    if (closing) return;
    setClosing(true);

    setTimeout(() => {
      callback();
    }, 300);
  };

  return (
    <div className="confirm-modal-background">
      <div className={`confirm-modal-wrapper ${closing ? "closing" : ""}`}>
        <div className="confirm-modal-container">
          <img className="confirm-modal-icon" src={IconWarning} alt="Alerta" />
          <div className="confirm-modal-text-container">
            <h1 className="confirm-modal-title">{title}</h1>
            <p className="confirm-modal-text">{text}</p>
          </div>
          <div className="confirm-modal-footer">
            <ModalCancelButton
              type="button"
              loading={isLoading}
              onClick={handleCancel}
              width="149px"
              height="40px"
              fontSize="13px"
            >
              Cancelar
            </ModalCancelButton>

            <YellowButton
              type="button"
              loading={isLoading}
              onClick={handleConfirm}
              width="149px"
              height="40px"
              fontSize="13px"
            >
              Confirmar
            </YellowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
