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
      const authToken =
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWlvQGdtYWlsLmNvbSIsImV4cCI6MTc1NTkyMzY1NSwicm9sZSI6IkFETUlOIiwibmFtZSI6ImNhaW9AZ21haWwuY29tIn0.D90um6pG9j1pTdLJiG_p5kouBMSiz6HDYxWB5QlGOLo";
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
      const authToken =
        "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJjYWlvQGdtYWlsLmNvbSIsImV4cCI6MTc1NTkyMzY1NSwicm9sZSI6IkFETUlOIiwibmFtZSI6ImNhaW9AZ21haWwuY29tIn0.D90um6pG9j1pTdLJiG_p5kouBMSiz6HDYxWB5QlGOLo";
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
    navigate(`/editar-livro/${bookToEdit.id}`, { state: { book: bookToEdit } });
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
