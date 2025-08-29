import "./style.css";
import DescriptionModal from "../Modals/DescriptionModal";
import Card from "../Card";

interface BorrowedBook {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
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
          books.map((book) => (
            <Card
              key={book.id}
              title={book.title}
              author={book.author}
              publicationYear={book.yearPublication}
            />
          ))
        ) : (
          <div>
            <p className="no-borrowed-books-text">Este usuário não possui livros emprestados no momento.</p>
          </div>
        )}
      </div>
    </DescriptionModal>
  );
}
