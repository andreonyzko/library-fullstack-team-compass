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
  const navigate = useNavigate();

  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("todos");

  const statusOptions = [
    { value: "todos", label: "Todos" },
    { value: "disponivel", label: "Disponível" },
    { value: "emprestados", label: "Emprestados" },
  ];

  function filterBooks(books: Book[], search: string, status: string) {
    return books.filter(book => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "todos" ||
        (status === "disponivel" && book.status?.toUpperCase() === "DISPONIVEL") ||
        (status === "emprestados" && book.status?.toUpperCase() === "EMPRESTADO");

      return matchesSearch && matchesStatus;
    });
  }
  async function fetchBooks() {
    try {
      const response = await api.get("/api/books")
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  }

  async function handleDelete(bookId: number) {
    try {
      await api.delete(`/api/books/${bookId}`)
      setBooks(books.filter((book) => book.id !== bookId));
      alert("Livro deletado com sucesso!");
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
      alert("Erro ao deletar livro. Tente novamente.");
    }
  }

  function handleEdit(bookToEdit: Book) {
    navigate(`/editar-livro/${bookToEdit.id}`, { state: { book: bookToEdit } });
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
  }

  return (
    <div className="book-collection-container">
      <SearchBar
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        filterValue={status}
        onFilterChange={setStatus}
        filterOptions={statusOptions}
        onSubmit={handleSearchSubmit}
        filterLabel="Filtrar por:"
        placeholder="Buscar livro..."
      />
      <div className="book-list-container">
        {filterBooks(books, search, status).map((book) => (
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
