import "./style.css";
import { useEffect, useState } from "react";
import IconSuccess from "../../../assets/icons/success-icon-blue.svg";
import IconError from "../../../assets/icons/error-icon-red.svg";

interface InfoModalProps {
  title: string;
  message: string;
  isError?: boolean;
  duration?: number;
  onClose?: () => void;
}

export default function InfoModal({
  title,
  message,
  isError = false,
  duration = 3000,
  onClose = () => {},
}: InfoModalProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => onClose(), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!visible) return null;

  return (
    <div className="info-modal-background">
      <div className={`info-modal-container ${!visible ? "fade-out" : ""}`}>
        <img
          className="info-modal-icon"
          src={isError ? IconError : IconSuccess}
          alt={isError ? "Erro" : "Sucesso"}
        />
        <div className="info-modal-text-container">
          <h1 className="info-modal-title">{title}</h1>
          <p className="info-modal-text">{message}</p>
        </div>
      </div>
    </div>
  );
}
