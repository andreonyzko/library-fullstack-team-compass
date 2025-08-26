import "./style.css"
import DescriptionModal from "../Modals/DescriptionModal";

interface PopUpBorrowedBooksProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PopUpBorrowedBooks({ isOpen, onClose }: PopUpBorrowedBooksProps) {
  if (!isOpen) return null; // não renderiza nada se estiver fechado

  return (
    <DescriptionModal closeModal={onClose}>
      <div className="books-container">
        <p>Aqui vai todo o conteúdo dos livros emprestados</p>
      </div>
    </DescriptionModal>
  );
}

