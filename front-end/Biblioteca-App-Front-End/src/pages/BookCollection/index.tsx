import { useState, useEffect } from "react";
import "./style.css";
import api from "../../services/axios";

interface Book {
  id: number;
  title: string;
  author: string;
}

export default function BookCollection() {
  const [books, setBooks] = useState<Book[]>([]);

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

  return (
    <div>
      <h1>Acervo de livros</h1>
      <div className="book-list-container">
        {books.map((book) => (
          <div key={book.id} className="book-card-placeholder">
            <h2>{book.title}</h2>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
