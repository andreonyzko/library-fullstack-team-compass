import type { ReactNode, MouseEventHandler } from "react";
import CloseIcon from '../../assets/icons/close-icon-red.svg';
import "./style.css";

interface GeneralErrorMessageProps {
  children: ReactNode;
  onClose?: MouseEventHandler<HTMLButtonElement>;
}

export default function GeneralErrorMessage({ children, onClose }: GeneralErrorMessageProps) {
  return (
    <div className="error-container">
      <span>{children}</span>
      {onClose && (
        <button className="close-button" onClick={onClose}>
          <img src={CloseIcon} alt="Fechar" />
        </button>
      )}
    </div>
  );
}
