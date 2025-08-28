import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";
import SearchBar from "../../components/SearchBar";

interface Book {
  id: number;
  title: string;
  author: string;
  yearPublication: number;
  isbn: string;
  status?: string;
}

export default function BookCollection() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [filterValue, setFilterValue] = useState("todos");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await api.get("/api/books");
        setBooks(response.data);
      } catch (error) {
        console.error("Erro ao buscar livros:", error);
      }
    }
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
    navigate(`/editar-livro/${bookToEdit.id}`, { state: { book: bookToEdit } });
  }

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      book.author.toLowerCase().includes(searchValue.toLowerCase());
    const status = filterValue;
    const matchesStatus =
      status === "todos" ||
      (status === "disponivel" && (book.status?.toUpperCase() ?? "DISPONIVEL") === "DISPONIVEL") ||
      (status === "emprestados" && (book.status?.toUpperCase() === "EMPRESTADO"));
    return matchesSearch && matchesStatus;
  });

  function handleSearchSubmit(event: React.FormEvent) {
    event.preventDefault();
  }

    const statusOptions = [
    { value: "todos", label: "Todos" },
    { value: "disponivel", label: "Disponível" },
    { value: "emprestados", label: "Emprestados" },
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
      />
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
