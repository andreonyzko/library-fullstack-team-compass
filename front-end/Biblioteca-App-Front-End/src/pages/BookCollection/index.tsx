import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";
import BookCard from "../../components/BookCard";

interface Book {
  id: number;
  title: string;
  author: string;
}

export default function BookCollection() {
  const [books, setBooks] = useState<Book[]>([]);

  async function fetchBooks() {
    try {
      const response = await api.get("/api/books");
      setBooks(response.data);
    } catch (error) {
      console.error("Erro ao buscar livros:", error);
    }
  }

  // AQUI ESTÁ A FUNÇÃO QUE FALTAVA
  async function handleDelete(bookId: number) {
    try {
      await api.delete(`/api/books/${bookId}`);
      setBooks(books.filter((book) => book.id !== bookId));
      alert("Livro deletado com sucesso!");
    } catch (error) {
      console.error("Erro ao deletar livro:", error);
      alert("Erro ao deletar livro. Tente novamente.");
    }
  }

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <div>
      <h1>Acervo de livros</h1>
      <div className="book-list-container">
        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            onDelete={() => handleDelete(book.id)}
          />
        ))}
      </div>
    </div>
  );
}
