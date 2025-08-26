import { useEffect, useState } from "react";
import "./style.css";
import ModalCancelButton from "../../ModalCancelButton";
import YellowButton from "../../YellowButton";

interface FormModalProps {
  title: string;
  children: React.ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function FormModal({
  title,
  children,
  onConfirm,
  onCancel,
}: FormModalProps) {
  const [closing, setClosing] = useState(false);

  const handleClose = (callback: () => void) => {
    if (closing) return;
    setClosing(true);

    setTimeout(() => {
      callback();
    }, 500); // tempo igual ao CSS de animação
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
              type="submit"
              // loading={isLoading}
              onClick={() => handleClose(onCancel)}
              width="189px"
              fontSize="14px"
            >
              Cancelar
            </ModalCancelButton>

            <YellowButton
              type="submit"
              // loading={isLoading}
              onClick={() => handleClose(onConfirm)}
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
