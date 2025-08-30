import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import SearchBar from "../../components/SearchBar";
import { useAppSelector } from "../../store/hooks";
import ConfirmModal from "../../components/Modals/ConfirmModal";
import InfoModal from "../../components/Modals/InfoModal";
import GeneralInput from "../../components/GeneralInput";
import YellowButton from "../../components/YellowButton";
import PopUpEditBook from "../../components/PopUpEditBook";
import ModalCancelButton from "../../components/ModalCancelButton";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  status?: string;
  userId?: number;
}

export default function BookCollection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const role = useAppSelector((state) => state.auth.role);
  // para empréstimo/devolução
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<number | null>(null);
  const [showInputEmail, setShowInputEmail] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [actionType, setActionType] = useState<"loan" | "return" | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // para exclusão de livro
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null);

  // Info modal (sucesso / erro) — mesmo padrão do RegisteredUsers
  const [infoModal, setInfoModal] = useState<{
    open: boolean;
    title: string;
    message: string;
    isError?: boolean;
  }>({ open: false, title: "", message: "", isError: false });

  const [currentUserId, setCurrentUserId] = useState<number | null>(null);
  useEffect(() => {
    fetchBooks();
    if (role === "USER") {
      fetchCurrentUser();
    }
  }, [role]);

  async function fetchCurrentUser() {
    try {
      const response = await api.get("/api/auth/me");
      setCurrentUserId(response.data.id);
    } catch (error) {
      console.error("Erro ao buscar usuário atual:", error);
    }
  }

  async function fetchBooks() {
    try {
      const responseBooks = await api.get("/api/books");
      setBooks(responseBooks.data);
    } catch {
      setInfoModal({
        open: true,
        title: "Erro",
        message: "Não foi possível buscar os livros.",
        isError: true,
      });
    }
  }

  // abrir modal de edição
  function handleEdit(bookToEdit: Book) {
    setSelectedBook(bookToEdit);
    setIsModalOpen(true);
  }

  // abrir modal de exclusão (não deletar na hora)
  function handleDeleteClick(book: Book) {
    setBookToDelete(book);
    setIsDeleteModalOpen(true);
  }

  async function confirmDelete() {
    if (!bookToDelete) return;

    try {
      await api.delete(`/api/books/${bookToDelete.id}`);
      setBooks((currentBooks) =>
        currentBooks.filter((b) => b.id !== bookToDelete.id)
      );
      setInfoModal({
        open: true,
        title: "Sucesso",
        message: "Livro excluído com sucesso!",
        isError: false,
      });
    } catch {
      setInfoModal({
        open: true,
        title: "Erro",
        message: "Erro ao deletar livro. Pode ser que ele esteja emprestado.",
        isError: true,
      });
    } finally {
      setIsDeleteModalOpen(false);
      setBookToDelete(null);
    }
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
          await fetchBooks();
          setInfoModal({
            open: true,
            title: "Sucesso",
            message: "Empréstimo realizado com sucesso.",
            isError: false,
          });
        } catch {
          setInfoModal({
            open: true,
            title: "Erro",
            message: "Erro ao realizar empréstimo.",
            isError: true,
          });
        } finally {
          setIsLoading(false);
        }
      } else if (role === "ADMIN") {
        setSelectedBookId(bookId);
        setShowInputEmail(true);
        setActionType("loan");
      }
    }
  }

  async function confirmAction() {
    if (selectedBookId === null) return;
    setIsLoading(true);

    if (actionType === "return") {
      try {
        await api.post(`/api/books/${selectedBookId}/return`);
        await fetchBooks();
        setInfoModal({
          open: true,
          title: "Sucesso",
          message: "Devolução realizada com sucesso.",
          isError: false,
        });
      } catch {
        setInfoModal({
          open: true,
          title: "Erro",
          message: "Erro ao realizar devolução.",
          isError: true,
        });
      } finally {
        setIsLoading(false);
      }
    } else if (actionType === "loan") {
      try {
        const response = await api.get("/api/users");
        const users = response.data;
        const user = users.find((u: { email: string }) => u.email === email);

        if (!user) {
          setInfoModal({
            open: true,
            title: "Erro",
            message: "Usuário não encontrado com esse e-mail.",
            isError: true,
          });
          setIsLoading(false);
          cancelAction();
        }

        await api.post(`/api/books/${selectedBookId}/loan/${user.id}`);
        await fetchBooks();
        setInfoModal({
          open: true,
          title: "Sucesso",
          message: "Empréstimo realizado com sucesso.",
          isError: false,
        });
      } catch {
        setInfoModal({
          open: true,
          title: "Erro",
          message: "Erro ao realizar empréstimo.",
          isError: true,
        });
      } finally {
        setIsLoading(false);
      }
    }

    // reset estado
    setShowConfirmModal(false);
    setShowInputEmail(false);
    setSelectedBookId(null);
    setEmail("");
    setActionType(null);
  }

  function cancelAction() {
    setShowConfirmModal(false);
    setShowInputEmail(false);
    setSelectedBookId(null);
    setEmail("");
    setActionType(null);
  }

  function canUserActionOnBook(book: Book): boolean {
    if (role === "ADMIN") return true;

    if (role === "USER") {
      if (book.status === "DISPONIVEL") return true;
      if (book.status === "EMPRESTADO" && book.userId === currentUserId) return true;

      return false;
    }

    return false;
  }

  return (
    <div className="collection-page-container">
      {infoModal.open && (
        <InfoModal
          title={infoModal.title}
          message={infoModal.message}
          isError={infoModal.isError}
          duration={3000}
          onClose={() => setInfoModal((prev) => ({ ...prev, open: false }))}
        />
      )}

      <SearchBar
        searchValue={searchValue}
        onSearchChange={(e) => setSearchValue(e.target.value)}
        onSubmit={handleSearchSubmit}
        filterValue={filterValue}
        onFilterChange={setFilterValue}
        filterOptions={statusOptions}
      />

      {isModalOpen && selectedBook && (
        <PopUpEditBook
          book={selectedBook}
          closeModal={() => setIsModalOpen(false)}
          onUpdate={(updatedBook) => {
            setBooks((prev) =>
              prev.map((b) => (b.id === updatedBook.id ? updatedBook : b))
            );
          }}
          onResult={({ success, message }) => {
            setInfoModal({
              open: true,
              title: success ? "Sucesso" : "Erro",
              message,
              isError: !success,
            });
          }}
        />
      )}

      <div className="book-list-container">
        {filteredBooks.map((book) => (
          <Card
            key={book.id}
            title={book.title}
            author={book.author}
            publicationYear={book.yearPublication}
            status={book.status || "DISPONÍVEL"}
            onBookAction={canUserActionOnBook(book) ? () => handleBook(book.id, book.status) : undefined}
            onEdit={() => handleEdit(book)}
            onDelete={() => handleDeleteClick(book)}
          />
        ))}
      </div>

      {showInputEmail && (
        <div className="popup-input-email">
          <div className="loan-input-container">
            <div className="loan-input-header">
              <p>Digite o e-mail do usuário</p>
            </div>

            <div className="main-input-container">
              <GeneralInput
                value={email}
                type="email"
                placeholder="Digite o e-mail do usuário"
                label="E-mail"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="button-container">
              <ModalCancelButton
                type="button"
                loading={false}
                onClick={() => cancelAction()}
                width="200px"
              >
                Cancelar
              </ModalCancelButton>
              <YellowButton
                type="button"
                loading={email.length < 6}
                onClick={() => setShowConfirmModal(true)}
                width="200px"
              >
                Avançar
              </YellowButton>
            </div>
          </div>
        </div>
      )}

      {showConfirmModal && (
        <ConfirmModal
          title={
            actionType === "return"
              ? "Confirmar devolução"
              : "Confirmar empréstimo"
          }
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

      {isDeleteModalOpen && bookToDelete && (
        <ConfirmModal
          title="Confirmar exclusão"
          text={`Tem certeza que deseja excluir o livro "${bookToDelete.title}"?`}
          onConfirm={confirmDelete}
          onCancel={() => {
            setIsDeleteModalOpen(false);
            setBookToDelete(null);
          }}
          isLoading={false}
        />
      )}
    </div>
  );
}