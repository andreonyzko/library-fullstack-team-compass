import { useEffect, useState } from "react";
import "./style.css";
import ModalCancelButton from "../../ModalCancelButton";
import YellowButton from "../../YellowButton";

interface FormModalProps {
  title: string;
  children: React.ReactNode;
  onConfirm: () => void;
  isLoading?: boolean;
  closeModal: () => void;
}

export default function FormModal({
  title,
  children,
  onConfirm,
  closeModal,
  isLoading = false,
}: FormModalProps) {
  const [closing, setClosing] = useState(false);

const handleClose = () => {
  setClosing(true);
  setTimeout(closeModal, 500);
};

  // trava o scroll do body enquanto o modal está aberto
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className="form-modal-background">
      <div className={`form-modal-wrapper ${closing ? "closing" : ""}`}>
        <div className="form-modal-container">
          <div className="form-modal-header">{title}</div>

          <div className="form-modal-main-content-wrapper">
            <div className="modal-main-content">{children}</div>
          </div>

          <div className="form-modal-footer">
            <ModalCancelButton
              type="button"
              loading={isLoading}
              onClick={handleClose}
              width="189px"
              fontSize="14px"
            >
              Cancelar
            </ModalCancelButton>

            <YellowButton
              type="button"
              loading={isLoading}
              onClick={onConfirm}
              width="189px"
              fontSize="14px"
            >
              Confirmar
            </YellowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
