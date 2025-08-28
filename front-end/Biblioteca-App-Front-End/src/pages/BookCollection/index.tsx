import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import SearchBar from "../../components/SearchBar";
import { useAppSelector } from "../../store/hooks";
import ConfirmModal from "../../components/Modals/ConfirmModal";
import GeneralInput from "../../components/GeneralInput";
import YellowButton from "../../components/YellowButton";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  isbn: string;
  status?: string;
  userId?: number;
}
export default function BookCollection() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const navigate = useNavigate();
  const role = useAppSelector((state) => state.auth.role);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const [showInputEmail, setShowInputEmail] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [actionType, setActionType] = useState<"loan" | "return" | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);


  async function fetchBooks() {
    try {
      const responseBooks = await api.get("/api/books");

      if (role === "ADMIN") {
        setBooks(responseBooks.data);
      }
      else if (role === "USER") {
        const responseUser = await api.get("/api/auth/me");
        setBooks(responseBooks.data.filter((book: Book) => book.status === "DISPONIVEL" || book.userId === responseUser.data.id));
      }
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  }


  async function handleDelete(bookId: number) {
    if (!window.confirm("Tem certeza que deseja excluir este livro?")) return;
    try {
      await api.delete(`/api/books/${bookId}`);
      setBooks((currentBooks) =>
        currentBooks.filter((book) => book.id !== bookId)
      );
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
      alert("Erro ao deletar livro. Pode ser que ele esteja emprestado.");
    }
  }

  function handleEdit(bookToEdit: Book) {
    navigate(`/editar-livro/${bookToEdit.id}`, { state: { book: bookToEdit } });
  }

  function handleSearchSubmit(event: React.FormEvent) {
    event.preventDefault();
  }


  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      book.author.toLowerCase().includes(searchValue.toLowerCase());
    const status = filterValue;
    const matchesStatus =
      status === "todos" ||
      (status === "DISPONIVEL" && book.status === "DISPONIVEL") ||
      (status === "EMPRESTADOS" && book.status === "EMPRESTADO");
    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    { value: "todos", label: "Todos" },
    { value: "DISPONIVEL", label: "Disponível" },
    { value: "EMPRESTADOS", label: "Emprestados" },
  ];

  async function handleBook(bookId: number, bookStatus: string | undefined) {
    if (bookStatus === "EMPRESTADO") {
      setSelectedBookId(bookId);
      setActionType("return");
      setShowConfirmModal(true);
    } else if (bookStatus === "DISPONIVEL") {
      if (role === "USER") {
        setIsLoading(true);
        try {
          const responseUser = await api.get("/api/auth/me");
          await api.post(`/api/books/${bookId}/loan/${responseUser.data.id}`);
          fetchBooks();
        } catch (error) {
          console.error("Erro ao realizar empréstimo:", error);
          alert("Erro ao realizar empréstimo.");
        }
        setIsLoading(false);
      } else if (role === "ADMIN") {
        setSelectedBookId(bookId);
        setShowInputEmail(true);
        setActionType("loan");
      }
    }
  }


  async function confirmAction() {
    if (selectedBookId !== null) {
      setIsLoading(true);
      if (actionType === "return") {
        try {
          await api.post(`/api/books/${selectedBookId}/return`);
          fetchBooks();
        } catch (error) {
          console.error("Erro ao realizar devolução:", error);
          alert("Erro ao realizar devolução.");
        }
      } else if (actionType === "loan") {
        try {
          const response = await api.get("/api/users");
          const users = response.data;
          const user = users.find((u: { email: string }) => u.email === email);

          if (!user) {
            alert("Usuário não encontrado com esse e-mail.");
            setIsLoading(false);
            return;
          }

          await api.post(`/api/books/${selectedBookId}/loan/${user.id}`);
          fetchBooks();
        } catch (error) {
          console.error("Erro ao realizar empréstimo:", error);
          alert("Erro ao realizar empréstimo.");
        }
      }
      setIsLoading(false);
      setShowConfirmModal(false);
      setShowInputEmail(false);
      setSelectedBookId(null);
      setEmail("");
      setActionType(null);
    }
  }

  function cancelAction() {
    setShowConfirmModal(false);
    setShowInputEmail(false);
    setSelectedBookId(null);
    setEmail("");
    setActionType(null);
  }

  return (
    <div className="collection-page-container">
      <SearchBar
        searchValue={searchValue}
        onSearchChange={(e) => setSearchValue(e.target.value)}
        onSubmit={handleSearchSubmit}
        filterValue={filterValue}
        onFilterChange={setFilterValue}
        filterOptions={statusOptions}
      />

      <div className="book-list-container">
        {filteredBooks.map((book) => (
          <Card
            key={book.id}
            title={book.title}
            author={book.author}
            publicationYear={book.yearPublication}
            status={book.status || "DISPONÍVEL"}
            onBookAction={() => handleBook(book.id, book.status)}
            onEdit={() => handleEdit(book)}
            onDelete={() => handleDelete(book.id)}
          />
        ))}
      </div>

      {showInputEmail && (
        <div className="popup-input-email">
          <GeneralInput
            value={email}
            type="email"
            placeholder="Digite o e-mail do usuário"
            label="E-mail"
            onChange={(e) => setEmail(e.target.value)}
          />
          <YellowButton
            type="button"
            loading={email.length < 6}
            onClick={() => setShowConfirmModal(true)}
          >
            Avançar
          </YellowButton>
        </div>
      )}

      {showConfirmModal && (
        <ConfirmModal
          title={actionType === "return" ? "Confirmar devolução" : "Confirmar empréstimo"}
          text={
            actionType === "return"
              ? "Tem certeza que deseja devolver este livro?"
              : `Tem certeza que deseja emprestar este livro para o e-mail: ${email}?`
          }
          onConfirm={confirmAction}
          onCancel={cancelAction}
          isLoading={isLoading}
        />
      )}
    </div>
  );
}
