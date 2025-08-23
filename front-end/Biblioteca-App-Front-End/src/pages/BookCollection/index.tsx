import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./style.css";
import api from "../../services/axios";
import Card from "../../components/Card";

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
  const navigate = useNavigate();

  async function fetchBooks() {
    try {
      const authToken = "COLE_SEU_TOKEN_DE_ADMIN_AQUI";
      const response = await api.get("/api/books", {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  }

  async function handleDelete(bookId: number) {
    try {
      const authToken = "COLE_SEU_TOKEN_DE_ADMIN_AQUI";
      await api.delete(`/api/books/${bookId}`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      setBooks(books.filter((book) => book.id !== bookId));
      alert("Livro deletado com sucesso!");
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
      alert("Erro ao deletar livro. Tente novamente.");
    }
  }

  function handleEdit(bookToEdit: Book) {
    navigate("/cadastro-de-livros", { state: { book: bookToEdit } });
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div className="book-list-container">
      {books.map((book) => (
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
  );
}
