import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import SearchBar from "../../components/SearchBar";
import { useAppSelector } from "../../store/hooks";
import PopUpEditBook from "../../components/PopUpEditBook";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  status?: string;
  userId?: number;
}

export default function BookCollection() {
  const[isModalOpen,setIsModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const role = useAppSelector((state) => state.auth.role);

  async function fetchBooks() {
    try {
      const responseBooks = await api.get("/api/books");
      console.log("Books data admin:", responseBooks.data);
      if (role === "ADMIN") {
        setBooks(responseBooks.data);

      }
      else if (role === "USER") {
        const responseUser = await api.get("/api/auth/me");
        console.log("User state:", responseUser.data);
        setBooks(responseBooks.data.filter((book: Book) => book.status === "DISPONIVEL" || book.userId === responseUser.data.id));
        console.log("Books state user:", responseBooks.data);
      }
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  async function handleDelete(bookId: number) {
    if (!window.confirm("Tem certeza que deseja excluir este livro?")) return;
    try {
      await api.delete(`/api/books/${bookId}`);
      setBooks((currentBooks) =>
        currentBooks.filter((book) => book.id !== bookId)
      );
      alert("Livro deletado com sucesso!");
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
      alert("Erro ao deletar livro. Pode ser que ele esteja emprestado.");
    }
  }

  function handleEdit(bookToEdit: Book) {
    setSelectedBook(bookToEdit);
    setIsModalOpen(true);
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

  function handleSearchSubmit(event: React.FormEvent) {
    event.preventDefault();
  }

  const statusOptions = [
    { value: "todos", label: "Todos" },
    { value: "DISPONIVEL", label: "Disponível" },
    { value: "EMPRESTADOS", label: "Emprestados" },
  ];

  return (
    <div className="collection-page-container">
      <SearchBar
        searchValue={searchValue}
        onSearchChange={(e) => setSearchValue(e.target.value)}
        onSubmit={handleSearchSubmit}
        filterValue={filterValue}
        onFilterChange={setFilterValue}
        filterOptions={statusOptions}
      />{isModalOpen && selectedBook && (
  <PopUpEditBook
    book={selectedBook}
    onClose={() => setIsModalOpen(false)}
    onUpdate={(updatedBook) => {
      setBooks((prev) =>
        prev.map((b) => (b.id === updatedBook.id ? updatedBook : b))
      );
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
            onEdit={() => handleEdit(book)}
            onDelete={() => handleDelete(book.id)}
          />
        ))}
      </div>
    </div>
  );
}
