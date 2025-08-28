import "./style.css";
import DescriptionModal from "../Modals/DescriptionModal";

interface BorrowedBook {
  id: number;
  title: string;
}

interface PopUpBorrowedBooksProps {
  isOpen: boolean;
  onClose: () => void;
  books: BorrowedBook[];
  userName: string;
}

export default function PopUpBorrowedBooks({
  isOpen,
  onClose,
  books,
  userName,
}: PopUpBorrowedBooksProps) {
  if (!isOpen) return null;

  return (
    <DescriptionModal title={`Livros com ${userName}`} closeModal={onClose}>
      <div className="books-container">
        {books.length > 0 ? (
          <ul>
            {books.map((book) => (
              <li key={book.id}>{book.title}</li>
            ))}
          </ul>
        ) : (
          <p>Este usuário não possui livros emprestados no momento.</p>
        )}
      </div>
    </DescriptionModal>
  );
}
