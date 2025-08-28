import { type ReactNode } from "react";
import "./style.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export default function UserBooksModal({
  isOpen,
  onClose,
  title,
  children,
}: ModalProps) {
  if (!isOpen) {
    return null; // Se não estiver aberto, não renderiza nada
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="modal-close-button" onClick={onClose}>
            &times; {/* Isso é um 'X' para fechar */}
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
